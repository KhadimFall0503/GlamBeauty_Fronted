import React, { useState } from 'react';

const HookState = () => {
  const [count, setCount] = useState(0);

  const Incrémenter = () => setCount(count + 1);
  const Décrementer = () => setCount(count - 1);
  const Reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200 p-4">
      <div className="card shadow-xl bg-base-100 p-6 w-full max-w-sm text-center">
        <h1 className="text-3xl font-bold text-primary mb-4">Compteur avec useState</h1>
        <p className="text-xl mb-6">Le compteur est à : <span className="font-bold">{count}</span></p>
        <div className="flex justify-between gap-4">
          <button onClick={Incrémenter} className="btn btn-success flex-1">Incrémenter</button>
          <button onClick={Décrementer} className="btn btn-warning flex-1">Décrementer</button>
          <button onClick={Reset} className="btn btn-error flex-1">Reset</button>
        </div>
      </div>
    </div>
  );
};

export default HookState;
