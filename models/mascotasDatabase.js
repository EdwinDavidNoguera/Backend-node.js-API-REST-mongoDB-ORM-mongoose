import dbClient from "../config/dbClient.js";
import { ObjectId } from "mongodb";
import mascotasSchema from "../schemas/mascotasSchema.js";

class MascotasDatabase {
    //metodo para obtener todas las mascotas usando return await
    async obtenerTodasMascotas() {
        // return await dbClient.db
        // .collection('mascotas')
        // .find({})//filtrar según criterio si hay mas coleciones
        // .toArray();
        return await mascotasSchema.find();
    }
    //metodo para crear una nueva mascota
    async crearMascota(mascota) {
        //definir la coleccion
        // const mascotasCollection = dbClient.db.collection('mascotas');
        // //insertar la mascota en la coleccion
        // await mascotasCollection.insertOne(mascota);
        return await mascotasSchema.create(mascota);
    }
    //metodo para eliminar una mascota por id
    async eliminarMascota(id) {
        // const mascotasCollection = dbClient.db.collection('mascotas');
        // const result = await mascotasCollection.deleteOne({ _id: new ObjectId(id) });
        // return result;
        return await mascotasSchema.findByIdAndDelete(id);
    }
    //metodo para obtener una mascota por id con return await
    async obtenerMascotaPorId(id) {
        // // Validar formato del ObjectId ANTES de usarlo
        // if (!ObjectId.isValid(id)) {
        //     return null; 
        // }
        // return await dbClient.db
        // .collection('mascotas')
        // .findOne({ _id: new ObjectId(id) });
        return await mascotasSchema.findById(id);
    }
    //metodo para actualizar una mascota por id usando constantes
    async actualizarMascotaPorId(id, datosActualizados) {
        // Validar formato del ObjectId ANTES de usarlo
        // if (!ObjectId.isValid(id)) {
        //     return null; 
        // }
        // const mascotasCollection = dbClient.db.collection('mascotas');
        // const result = await mascotasCollection.updateOne(
        //     { _id: new ObjectId(id) },
        //     { $set: datosActualizados }
        // );
        // //validando que algun atributo haya sido modificado
        // if (result.matchedCount === 0) {
        //     return null; 
        // }
        
        // return result;
        return await mascotasSchema.findByIdAndUpdate(id, datosActualizados, { new: true, runValidators: true } );
    }
}

export default new MascotasDatabase();