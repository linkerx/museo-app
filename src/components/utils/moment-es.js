// webpack 2 metía todos los idiomas de moment en el bundle; con Vite hay que importarlo
import moment from 'moment';
import 'moment/dist/locale/es';

moment.locale('es');
