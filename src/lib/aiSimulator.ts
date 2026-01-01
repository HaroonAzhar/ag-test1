import { FileSystem } from '@/types';

interface AIEvent {
    time: number; // seconds
    message: string;
    files: Partial<FileSystem>;
}

const DEMO_EVENTS: AIEvent[] = [
    {
        time: 5,
        message: "Initializing project structure...",
        files: {
            '/style.css': `body {
  font-family: 'Inter', sans-serif;
  background: #111;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
}`
        }
    },
    {
        time: 10,
        message: "Creating the Counter component...",
        files: {
            '/script.js': `const app = document.getElementById('app');

const Counter = () => {
  const container = document.createElement('div');
  container.className = 'counter';
  return container;
};

app.appendChild(Counter());`
        }
    },
    {
        time: 15,
        message: "Adding state and interactivity...",
        files: {
            '/script.js': `const app = document.getElementById('app');

function createCounter() {
  const container = document.createElement('div');
  container.style.textAlign = 'center';
  
  const display = document.createElement('h1');
  display.innerText = '0';
  display.style.fontSize = '4rem';
  
  const btn = document.createElement('button');
  btn.innerText = 'Increment';
  btn.style.padding = '10px 20px';
  btn.style.fontSize = '1.2rem';
  btn.style.cursor = 'pointer';
  
  let count = 0;
  btn.onclick = () => {
    count++;
    display.innerText = count;
  };
  
  container.appendChild(display);
  container.appendChild(btn);
  
  return container;
}

app.innerHTML = '';
app.appendChild(createCounter());`
        }
    }
];

export function getAIEvents(startTime: number, endTime: number): AIEvent[] {
    return DEMO_EVENTS.filter(e => e.time > startTime && e.time <= endTime);
}
