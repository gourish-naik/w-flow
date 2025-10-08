export function runCode(code, data) {
  try {
    const fn = new Function("data", code);
    return fn(data);
  } catch (err) {
    throw new Error("Agent code error: " + err.message);
  }
}

// return map  id -> node
function idMap(nodes) {
  return new Map(nodes.map((n) => [n.id, n]));
}

// return adjacency list  sourceId -> [targetId, edge]
function buildGraph(edges) {
  const g = new Map();
  edges.forEach((e) => {
    if (!g.has(e.source)) g.set(e.source, []);
    g.get(e.source).push([e.target, e]);
  });
  return g;
}

function inject(str, vars) {
  if (!str) return str;
  return str.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? "");
}

export async function executeFlow(nodes, edges, env = {}, onUpdate = () => {}) {
  const nodeMap = idMap(nodes);
  const graph = buildGraph(edges);

  const triggers = nodes.filter((n) => n.type === "trigger");
  if (triggers.length === 0) return alert("No trigger node found");

  triggers.forEach(async (start) => {
    const queue = [{ id: start.id, payload: { hello: "world" } }];
    const visited = new Set();

    while (queue.length) {
      const { id: currentId, payload } = queue.shift();
      if (visited.has(currentId)) continue;
      visited.add(currentId);

      const current = nodeMap.get(currentId);
      onUpdate(current, payload);

      let out = payload;

      // AGENT
      if (current.type === "agent" && current.data.code) {
        try {
          out = runCode(current.data.code, payload);
        } catch (err) {
          alert(err.message);
          return;
        }
      }

      // REQUEST – must run BEFORE we push payload to neighbours
      if (current.type === "request") {
        const url = inject(current.data.url, env);
        const body = inject(current.data.body, env);
        const { method = "GET" } = current.data;
        const opts = {
          method,
          headers: { "Content-Type": "application/json" },
        };
        if (body && ["POST", "PUT", "PATCH"].includes(method)) opts.body = body;
        const res = await fetch(url, opts);
        const text = await res.text();
        console.log(res, text,">>>>")

        try {
        out = JSON.parse(text);   
        } catch {
        out = { text, _raw: text }; 
        }
      }

      // enqueue neighbours with **new** payload
      if (graph.has(currentId)) {
        graph.get(currentId).forEach(([targetId]) => {
          queue.push({ id: targetId, payload: out });
        });
      }
    }
  });
}
