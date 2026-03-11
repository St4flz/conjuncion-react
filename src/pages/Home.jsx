import BinaryBackground from '../components/layer/binary-background';
import Button from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  return (
    <>
      <BinaryBackground />
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center text-center mt-40 relative z-10">

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-pure-white text-glow-green mb-20">
          Conjunction calculator
        </h1>
        <div>
          <Button onClick={() => navigate('/loading')} variant="circular">
            Start
          </Button>
        </div>
      </div>
    </>
  );
}
