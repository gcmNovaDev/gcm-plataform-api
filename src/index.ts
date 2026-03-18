import express, { Application } from 'express';
import cors from 'cors';
import http from 'http';
import { errorHandler } from './middlewares/errorHandler.middleware'
import cookieParser from 'cookie-parser';
import path from 'path';
import routes from './routes/index'
import { db } from './config/db.config';

export class Server {
	private app: Application;
	private port: string;
	private server: http.Server;

	constructor() {
		this.app = express();
		this.port = process.env.PORT || '3001';
		this.server = http.createServer(this.app);

		this.middlewares();
		this.routes();
	}

	private middlewares(): void {
		this.app.use(express.json());
		this.app.use(cors());
		this.app.use(cookieParser());
		this.app.use(express.static(path.join(__dirname, 'public')));
		this.app.use(errorHandler); // Siempre al final de los middlewares
	}

	private routes(): void {
		this.app.use('/api', routes);
	}

	public start(): void {
		this.server.listen(this.port, () => {
            db.connect()
            .then(() => console.log('Conexión a SQL exitosa'))
            .catch((err) => console.error('Error de conexión a SQL:', err));
			console.log(`API corriendo en http://localhost:${this.port}`);
		});
	}
}