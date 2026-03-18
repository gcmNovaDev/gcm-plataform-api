import jwt from 'jsonwebtoken';

const generarJWT = (IdUsuario = '') => {
	return new Promise((resolve, reject) => {
		const payload = { IdUsuario };

		jwt.sign(
			payload,
			process.env.API_KEY_PROCESS,
			{
				expiresIn: '15min',
			},
			(err, token) => {
				if (err) {
					reject('No se pudo generar el token');
				} else {
					resolve(token);
				}
			},
		);
	});
};

const generarRefreshToken = (IdUsuario = '') => {
	return new Promise((resolve, reject) => {
		const payload = { IdUsuario };

		jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' }, (err, token) => {
			if (err) {
				console.error(err);
				reject('No se pudo generar el Refresh Token');
			} else {
				resolve(token);
			}
		});
	});
};

module.exports = {
	generarJWT,
	generarRefreshToken,
};