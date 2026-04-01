import './App.css';
import Formulario from './components/Formulario/Formulario';
import Listado from './components/Listado/Listado';
import Alerta from './components/Alerta/Alerta';

function App() {
  const citasMock = [
    { id: 1, mascota: 'Nina', propietario: 'Martin', fecha: '2021-08-05', hora: '08:20', sintomas: 'Le duele la pierna' },
    { id: 2, mascota: 'Sifon', propietario: 'Flecha', fecha: '2023-08-05', hora: '09:24', sintomas: 'Duerme mucho' },
    { id: 3, mascota: 'Floki', propietario: 'Ari', fecha: '2023-08-05', hora: '16:15', sintomas: 'No está comiendo' }
  ];

  return (
    <div className="app-root">
      <h1>ADMINISTRADOR DE PACIENTES</h1>
      <div className="container">
        <div className="column left">
          <h2>Crear mi Cita</h2>
          <Formulario />
        </div>
        <div className="column right">
          <h2>Administra tus citas</h2>
          <h3>hecho por matias <Naddeo></Naddeo></h3>
          <Listado citas={citasMock} />
        </div>
      </div>
      <Alerta mensaje="alerta!" />
    </div>
  );
}

export default App;
