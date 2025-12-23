// Configuracion de la Base de datos usando Sequelize
// En este codigo definimos la conexion a la BD SQLite usando Sequelize ORM
import { Sequelize } from "sequelize";
import path from "path";

// Esto es porque en ES Modules no tenemos __dirname por defecto y lo tenemos que definir asi
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


// Configuracion de la conexion a la base de datos SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',  
    storage: path.join(__dirname, './data/db.sqlite'),      // <-- Ruta al archivo de la base de datos SQLite
    logging: false,                                         // <-- Desactivar logging para evitar mensajes en la consola
});


// exportamos la instancia de sequelize para usarla en otros archivos
export default sequelize;