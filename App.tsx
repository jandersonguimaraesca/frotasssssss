import React, { useState, useEffect, createContext } from 'react';
import { User, Vehicle, Reservation, UserRole, ReservationContextType, FleetContextType } from './types';
import { SIMULATED_USERS, INITIAL_VEHICLES, INITIAL_RESERVATIONS } from './constants';
import AdminPanel from './features/AdminPanel';
import ColaboradorPanel from './features/ColaboradorPanel';
import { BarChart2, Calendar, Car, FileText, History, LogOut, QrCode, User as UserIcon } from 'lucide-react';

// --- Contexts for Global State ---
export const ReservationContext = createContext<ReservationContextType>({ reservations: [], setReservations: () => {} });
export const FleetContext = createContext<FleetContextType>({ vehicles: [], setVehicles: () => {} });

// --- Sidebar Component ---
interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  isActive: boolean;
  onClick: () => void;
}
const SidebarItem: React.FC<SidebarItemProps> = ({ icon, text, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center p-3 rounded-lg text-lg font-medium transition-colors duration-200 ${
      isActive ? 'bg-blue-600 text-white shadow-md' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-3">{text}</span>
  </button>
);
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  userRole: UserRole;
}
const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, userRole }) => {
  return (
    <div className="w-64 bg-gray-800 text-white flex flex-col h-full shrink-0 rounded-r-xl shadow-lg">
      <div className="p-6 text-center border-b border-gray-700">
        <h1 className="text-3xl font-bold text-blue-400">FrotaSebrae</h1>
        <p className="text-sm text-gray-400 mt-1">{userRole === 'admin' ? 'Painel Administrativo' : 'Painel do Colaborador'}</p>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {userRole === 'admin' ? (
          <>
            <SidebarItem icon={<BarChart2 size={20} />} text="Dashboard" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
            <SidebarItem icon={<UserIcon size={20} />} text="Usuários" isActive={activeTab === 'users'} onClick={() => setActiveTab('users')} />
            <SidebarItem icon={<Car size={20} />} text="Frota" isActive={activeTab === 'fleet'} onClick={() => setActiveTab('fleet')} />
            <SidebarItem icon={<Calendar size={20} />} text="Reservas" isActive={activeTab === 'reservations'} onClick={() => setActiveTab('reservations')} />
            <SidebarItem icon={<FileText size={20} />} text="Relatórios" isActive={activeTab === 'reports'} onClick={() => setActiveTab('reports')} />
          </>
        ) : (
          <>
            <SidebarItem icon={<Calendar size={20} />} text="Nova Reserva" isActive={activeTab === 'new-reservation'} onClick={() => setActiveTab('new-reservation')} />
            <SidebarItem icon={<History size={20} />} text="Minhas Reservas" isActive={activeTab === 'my-reservations'} onClick={() => setActiveTab('my-reservations')} />
            <SidebarItem icon={<QrCode size={20} />} text="Retirar/Devolver" isActive={activeTab === 'vehicle-pickup'} onClick={() => setActiveTab('vehicle-pickup')} />
          </>
        )}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button onClick={onLogout} className="w-full flex items-center justify-center py-2 px-4 bg-red-600 hover:bg-red-700 rounded-lg text-white font-semibold transition-colors">
          <LogOut size={20} className="mr-2" /> Sair
        </button>
      </div>
    </div>
  );
};


// --- Login Component ---
interface LoginProps {
  onLogin: (user: User) => void;
}
const LoginScreen: React.FC<LoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isFirstAccess, setIsFirstAccess] = useState(false);
    
    const handleLoginSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));

        const foundUser = SIMULATED_USERS.find(u => u.urm === username && u.password === password);

        if (foundUser) {
            setMessage(`Login bem-sucedido! Redirecionando...`);
            onLogin(foundUser);
        } else {
            setMessage('Usuário ou senha inválidos.');
            setIsLoading(false);
        }
    };
    
    const handleFirstAccessSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundUser = SIMULATED_USERS.find(u => u.urm === username);
        if (foundUser) {
             setMessage(`Senha temporária enviada para ${foundUser.email} (simulado).`);
        } else {
            setMessage('Usuário não encontrado.');
        }
        setIsLoading(false);
    }
    
    const formToShow = isFirstAccess ? (
         <form onSubmit={handleFirstAccessSubmit} className="space-y-6">
            <h3 className="text-xl font-semibold text-center text-gray-700">Recuperar Senha</h3>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Matrícula URM</label>
              <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required disabled={isLoading} />
            </div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border-transparent rounded-lg shadow-sm text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400" disabled={isLoading}>{isLoading ? 'Enviando...' : 'Solicitar Senha'}</button>
            <p className="text-center"><button type="button" onClick={() => setIsFirstAccess(false)} className="font-medium text-blue-600 hover:text-blue-500">Voltar para Login</button></p>
        </form>
    ) : (
         <form onSubmit={handleLoginSubmit} className="space-y-6">
            <h3 className="text-xl font-semibold text-center text-gray-700">Acesso ao Sistema</h3>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">Matrícula URM</label>
              <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required disabled={isLoading} />
            </div>
             <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Senha</label>
              <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" required disabled={isLoading} />
            </div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border-transparent rounded-lg shadow-sm text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400" disabled={isLoading}>{isLoading ? 'Entrando...' : 'Entrar'}</button>
            <p className="text-center"><button type="button" onClick={() => setIsFirstAccess(true)} className="font-medium text-blue-600 hover:text-blue-500">Esqueci minha senha / Primeiro acesso</button></p>
        </form>
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 p-4 font-sans">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 hover:scale-105">
                <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-8">
                    <span className="text-blue-600">FrotaSebrae</span>
                </h2>
                {formToShow}
                {message && <p className={`mt-4 text-center font-medium ${message.includes('bem-sucedido') ? 'text-green-600' : 'text-red-600'}`}>{message}</p>}
            </div>
        </div>
    );
};

// --- Main App Component ---
const App = () => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
    const [reservations, setReservations] = useState<Reservation[]>(INITIAL_RESERVATIONS);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    if (!currentUser) {
        return <LoginScreen onLogin={handleLogin} />;
    }

    return (
        <FleetContext.Provider value={{ vehicles, setVehicles }}>
            <ReservationContext.Provider value={{ reservations, setReservations }}>
                {currentUser.role === 'admin' && <AdminPanel onLogout={handleLogout} Sidebar={Sidebar} />}
                {currentUser.role === 'colaborador' && <ColaboradorPanel onLogout={handleLogout} currentUser={currentUser} Sidebar={Sidebar} />}
            </ReservationContext.Provider>
        </FleetContext.Provider>
    );
};

export default App;
