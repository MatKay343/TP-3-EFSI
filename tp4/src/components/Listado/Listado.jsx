import Cita from '../Cita/Cita';
import './Listado.css';

const Listado = ({ citas }) => {
  return (
    <div className="lista-citas">
      {citas.map((cita) => (
        <Cita key={cita.id} cita={cita} />
      ))}
    </div>
  );
};

export default Listado;
