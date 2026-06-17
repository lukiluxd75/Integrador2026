function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function gracefulShutdown(server, pool, serviceName) {
  const shutdown = async (signal) => {
    console.log(`\n${signal} recibido. Cerrando ${serviceName}...`);
    server.close(() => {
      console.log(`Servidor ${serviceName} cerrado.`);
      if (pool && pool.end) {
        pool.end().then(() => {
          console.log(`Pool de MySQL cerrado.`);
          process.exit(0);
        }).catch(() => process.exit(1));
      } else {
        process.exit(0);
      }
    });
    setTimeout(() => {
      console.error('Shutdown forzado por timeout.');
      process.exit(1);
    }, 10000);
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

function validarNumero(valor, campo) {
  const num = Number(valor);
  if (isNaN(num)) {
    throw new Error(`El campo "${campo}" debe ser un número válido`);
  }
  return num;
}

function validarEmail(email) {
  if (!email) return true;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

module.exports = { asyncHandler, gracefulShutdown, validarNumero, validarEmail };
