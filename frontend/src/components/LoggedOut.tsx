import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Component } from './Component';
import {
  imgRectangle,
  imgBattery,
  imgWifi,
  imgCellularConnection,
  imgUnion,
  imgUnion1,
} from '../assets';

interface LoggedOutProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

export default function LoggedOut({ onLogin }: LoggedOutProps) {
  const [email, setEmail] = useState('pawel@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await onLogin(email, password);
      navigate('/discover');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  if (showLogin) {
    return (
      <div className="bg-white relative size-full" data-name="Login">
        <div className="absolute bottom-[94.58%] left-0 right-0 top-0" data-name="Status Bar">
          <div className="absolute h-[16px] right-[14px] top-[15px] w-[68px]">
            <div className="absolute h-[12px] right-0 top-[2px] w-[25px]">
              <img alt="" className="block max-w-none size-full" src={imgBattery} />
            </div>
            <div className="absolute bottom-0 left-[29.41%] right-[39.71%] top-[6.25%]">
              <img alt="" className="block max-w-none size-full" src={imgWifi} />
            </div>
            <div className="absolute h-[12px] right-[50px] top-[2px] w-[18px]">
              <img alt="" className="block max-w-none size-full" src={imgCellularConnection} />
            </div>
          </div>
          <div className="absolute h-[23px] left-[21px] top-[8px] w-[56px]">
            <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[0.33px] not-italic right-[1.67px] text-[15px] text-black text-center top-[calc(50%-5.5px)] tracking-[-0.3333px]">
              9:27
            </p>
          </div>
        </div>

        <div className="absolute bg-white h-[812px] left-0 top-0 w-[375px]" />

        <h1 className="absolute left-[16px] top-[104px] font-['Comfortaa:Regular',sans-serif] font-normal text-[36px] text-black tracking-[-0.54px]">
          Log In
        </h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="absolute h-[52px] left-[16px] top-[176px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="absolute h-[52px] left-[16px] top-[244px] w-[343px] bg-white border-2 border-black px-4 font-['Roboto:Regular',sans-serif] text-[15px]"
            required
          />

          {error && (
            <div className="absolute left-[16px] top-[312px] w-[343px] text-red-600 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="absolute h-[52px] left-[16px] top-[344px] w-[343px] bg-black border-2 border-black rounded-[6px] font-['Roboto:Black',sans-serif] font-black text-[13px] text-white uppercase tracking-[0.52px] disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <div className="absolute left-[16px] top-[424px] w-[343px] text-center">
          <button onClick={() => setShowLogin(false)} className="text-black text-sm">
            ← Back
          </button>
        </div>

        <div className="absolute bg-black inset-[98.4%_32%_0.98%_32%] rounded-[10px]" />
      </div>
    );
  }
  return (
    <div className="bg-white relative size-full" data-name="Logged out" data-node-id="0:2">
      <div className="absolute bottom-[94.58%] left-0 right-0 top-0" data-name="Status Bar" data-node-id="0:3">
        <div className="absolute h-[16px] right-[14px] top-[15px] w-[68px]" data-name="Connections" data-node-id="0:23">
          <div className="absolute h-[12px] right-0 top-[2px] w-[25px]" data-name="Battery" data-node-id="0:24">
            <img alt="" className="block max-w-none size-full" src={imgBattery} />
          </div>
          <div className="absolute bottom-0 left-[29.41%] right-[39.71%] top-[6.25%]" data-name="Wifi" data-node-id="0:28">
            <img alt="" className="block max-w-none size-full" src={imgWifi} />
          </div>
          <div className="absolute h-[12px] right-[50px] top-[2px] w-[18px]" data-name="Cellular Connection" data-node-id="0:33">
            <img alt="" className="block max-w-none size-full" src={imgCellularConnection} />
          </div>
        </div>
        <div className="absolute h-[23px] left-[21px] top-[8px] w-[56px]" data-name="Time" data-node-id="0:39">
          <p className="absolute font-['SF_Pro_Text:Semibold',sans-serif] leading-[normal] left-[0.33px] not-italic right-[1.67px] text-[15px] text-black text-center top-[calc(50%-5.5px)] tracking-[-0.3333px]" data-node-id="0:40">
            9:27
          </p>
        </div>
      </div>
      <div className="absolute flex flex-col font-['SF_Pro_Text:Bold',sans-serif] justify-center leading-[0] left-[275.5px] not-italic text-[13px] text-black text-center text-nowrap top-[737px] tracking-[-0.195px] translate-x-[-50%] translate-y-[-50%] uppercase" data-node-id="0:45">
        <p className="leading-[normal] whitespace-pre">register</p>
      </div>
      <button
        onClick={() => setShowLogin(true)}
        className="absolute block cursor-pointer h-[52px] left-[16px] overflow-visible top-[727px] w-[167px]"
      >
        <div className="absolute bg-white border-2 border-black border-solid inset-0 rounded-[6px]" />
        <div className="absolute flex flex-col font-['Roboto:Black',sans-serif] font-black inset-[36.54%_37.13%_34.62%_36.53%] justify-center leading-[0] text-[13px] text-black text-center text-nowrap tracking-[0.52px] uppercase">
          <p className="leading-[normal] whitespace-pre">log in</p>
        </div>
      </button>
      <Link
        to="/register"
        className="absolute block cursor-pointer h-[52px] left-[192px] overflow-visible top-[727px] w-[167px]"
        data-name="Button"
        data-node-id="0:69"
      >
        <div className="absolute bg-black inset-0 rounded-[6px]" data-node-id="I0:69;0:43" />
        <div className="absolute flex flex-col font-['Roboto:Black',sans-serif] font-black inset-[36.54%_37.13%_34.62%_36.53%] justify-center leading-[0] text-[13px] text-center text-nowrap text-white tracking-[0.52px] uppercase">
          <p className="leading-[normal] whitespace-pre">register</p>
        </div>
      </Link>
      <div className="absolute h-[707px] left-0 top-0 w-[375px]" data-name="Rectangle" data-node-id="0:42">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgRectangle} />
      </div>
      <div className="absolute bg-black inset-[98.4%_32%_0.98%_32%] rounded-[10px]" data-name="Shape" data-node-id="0:115" />
      <div className="absolute contents left-[84px] top-[307px]" data-name="Group" data-node-id="0:119">
        <div className="absolute flex flex-col font-['Comfortaa:Regular',sans-serif] font-normal justify-center leading-[0] left-[216px] text-[48px] text-black text-center text-nowrap top-[334px] tracking-[-0.72px] translate-x-[-50%] translate-y-[-50%]" data-node-id="0:120">
          <p className="leading-[normal] whitespace-pre">photo</p>
        </div>
        <div className="absolute left-[84px] size-[38px] top-[312px]" data-name="Union" data-node-id="0:117">
          <img alt="" className="block max-w-none size-full" src={imgUnion} />
        </div>
        <div className="absolute flex items-center justify-center left-[84px] size-[38px] top-[312px]">
          <div className="flex-none rotate-[180deg]">
            <div className="relative size-[38px]" data-name="Union" data-node-id="0:121">
              <img alt="" className="block max-w-none size-full" src={imgUnion1} />
            </div>
          </div>
        </div>
      </div>
      <Component className="absolute h-[28px] left-[16px] top-[659px] w-[139px]" />
    </div>
  );
}

