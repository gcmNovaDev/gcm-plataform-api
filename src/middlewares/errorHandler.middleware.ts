export const errorHandler = (err, req, res, next) => {
	// Si el error ya tiene un código de estado, úsalo; de lo contrario, usa 500
	const statusCode = err.statusCode || 400;

	// Estructura de la respuesta de error
	const errorResponse = {
		success: false,
		message: err.message || 'Internal Server Error',
		// ...(process.env.NODE_ENV === 'development' && { stack: err.stack }), // Incluir stack solo en desarrollo
	};

	// Registrar el error en consola para depuración
	console.error(
		`[ERROR] ${statusCode} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`,
	);

	// Enviar la respuesta al cliente
	res.status(statusCode).json(errorResponse);
};