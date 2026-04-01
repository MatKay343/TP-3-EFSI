import './Alerta.css';

const Alerta = ({ mensaje }) => {
  if (!mensaje) return null;
  return <div className="alerta-error">{mensaje}</div>;
};

export default Alerta;
