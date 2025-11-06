import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { StatusBar } from './StatusBar';

interface RegisterProps {
  onRegister: (email: string, password: string, name: string, username: string) => Promise<void>;
}

export function Register({ onRegister }: RegisterProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onRegister(email, password, name, username);
      navigate('/discover');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white relative w-[375px] h-[812px]" data-name="Register">
      <StatusBar />
      <div className="absolute bg-white h-[812px] left-0 top-0 w-[375px]" />
      
      <div className="absolute h-[40px] left-[16px] top-[104px] w-[148px]">
        <h1 className="font-['Comfortaa:Regular',sans-serif] font-normal text-[36px] text-black tracking-[-0.54px]">
          Register
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="absolute h-[52px] left-[16px] top-[176px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
          required
        />

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="absolute h-[52px] left-[16px] top-[244px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="absolute h-[52px] left-[16px] top-[312px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="absolute h-[52px] left-[16px] top-[380px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
          required
        />

        {error && (
          <div className="absolute left-[16px] top-[448px] w-[343px] text-red-600 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="absolute h-[52px] left-[16px] top-[480px] w-[343px] bg-black border-2 border-black rounded-[6px] font-['Roboto:Black',sans-serif] font-black text-[13px] text-white uppercase tracking-[0.52px] disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <div className="absolute left-[16px] top-[560px] w-[343px] text-center">
        <Link to="/login" className="text-black text-sm">
          Already have an account? <span className="font-bold">Log in</span>
        </Link>
      </div>

      <div className="absolute bg-black inset-[98.4%_32%_0.98%_32%] rounded-[10px]" />
    </div>
  );
}

