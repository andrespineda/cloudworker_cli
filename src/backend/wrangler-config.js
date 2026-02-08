function constructWranglerConfig(config) {
  return {
    name: config.name || 'worker',
    main: config.main || 'src/index.js',
    compatibility_date: config.compatibility_date || new Date().toISOString().split('T')[0],
    routes: config.routes || [],
    workers_dev: config.workers_dev !== undefined ? config.workers_dev : true,
    // Add more configuration options as needed
  };
}

module.exports = { constructWranglerConfig };