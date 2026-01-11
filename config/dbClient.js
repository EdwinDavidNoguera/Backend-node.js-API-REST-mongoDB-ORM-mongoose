//importar dotenv para manejar variables de entorno
import dotenv from 'dotenv';
dotenv.config();

//importar la clase cliente de Mongoose
import mongoose from 'mongoose';
class DBClient {
    //constructor que llama al conect, cuidado azync no se puede llamar en nivel superior
    constructor(){
            this.connectarBaseDeDatos()
    }
    async connectarBaseDeDatos() {
        //Cliente de las variables de entorno tambien se suele llamar URL
        const queryString = process.env.CLIENT || 'mongodb://localhost:27017';
        await mongoose.connect(queryString); //para conectar a Mongoose usando patron singleton
        console.log('Conexión a la base de datos establecida correctamente con ODM mongoose.');
        console.log("Base conectada:", mongoose.connection.name);

    }
    async cerrarConexion() {
        try {
            await mongoose.disconnect();
            console.log('Conexión a la base de datos cerrada correctamente.');
        } catch (error) {
            console.error('Error al cerrar la conexión a la base de datos:', error);
        }
    }
}

export default new DBClient();