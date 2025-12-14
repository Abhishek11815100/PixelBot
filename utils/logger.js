import pino from 'pino'
import PinoPretty, { colorizerFactory } from 'pino-pretty'
import PinoHttp from 'pino-http'


const logger= pino({
    level: process.env.LOG_LEVEL|| 'info' ,
    transport:{
        target: 'pino-pretty',
        options: {
            translateTime: 'YYYY-MM-DD HH:MM:ss',
            colorizerFactory: true,
            ignore: 'pid,hostname'
        }
    }
});

export default logger;