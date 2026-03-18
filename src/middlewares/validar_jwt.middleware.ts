import { Request, Response, NextFunction, RequestHandler } from 'express';
import jwt from 'jsonwebtoken';

export const validarJWT: RequestHandler = (req, res, next) => {
	try {
		// Obtener el token desde el encabezado
		const authHeader = req.headers.authorization;
		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			res.status(401).json({
				msg: 'Token no proporcionado o formato inválido',
			});
			return;
		}
		const token = authHeader.split(' ')[1];

		// Verificar y decodificar el token
		const { IdUsuario } = jwt.verify(token, process.env.API_KEY_SIGO || '') as {
			IdUsuario: string;
		};
		req.body.idusuario = IdUsuario;

		next();
	} catch (error) {
		res.status(401).json({
			msg: 'Token no válido o expirado',
		});
		return;
	}
};