const headers = $request.headers;
const opKey = Object.keys(headers).find(
  (key) => key.toLowerCase() === "operation-type"
);
const op = opKey ? String(headers[opKey]) : "";

if (op.includes("updateVersion")) {
  console.log(`[CNCB] 拦截更新检查: ${op}`);
  $done({
    response: {
      status: 404,
      headers: { "Content-Type": "application/json" },
      body: "{}",
    },
  });
} else {
  $done({});
}
