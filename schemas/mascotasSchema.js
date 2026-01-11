import mongoose from "mongoose";

const mascotaSchema = new mongoose.Schema({
    nombre: {type: String,
        required: true}, //campo obligatorio

    edad: {type: Number,
        required: true,
        min: [0, 'La edad mínima es 0'],
        max: [20, 'La edad máxima es 20']}, //edad minima 0

    tipo: {type: String,
        enum: ['perro', 'gato', 'otro'],
        required: true},//enum para valores limitados

    raza: {type: String, 
        required: false},

    vacunado: {type: Boolean, 
        default: false},

    fechaIngreso: {type: Date, 
        default: Date.now},

    descripcion: {type: String, 
        required: false, maxlength: 500}
}, {
    timestamps: true //para crear campos de createdAt y updatedAt automaticamente
});

export default mongoose.model('mascotas', mascotaSchema);
