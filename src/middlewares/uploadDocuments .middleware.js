import createMulter from "../config/upload.multer.js";

const uploadFile = createMulter({
    Pasta:'documents',
    tiposPermtidos
    :[
        'application/pdf',
        'application/msword',

        'aplication/vnd.openxmlformats-officedocument.wordprocessingmml.cocument'],

    tamanhoArquivo: 10 * 1024 * 1024

}).single('doc');

export default uploadFile;