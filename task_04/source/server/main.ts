const server = Bun.serve({
  port: 3000,

  fetch() {
    return Response.json({
      status: 'ok',
    });
  },
});

console.log(`Server is running at ${server.url}`);
