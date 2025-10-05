import React from 'react';

interface CupolaFrameProps {
  children: React.ReactNode;
}

export function CupolaFrame({ children }: CupolaFrameProps) {
  return (
    <div className="relative">
      {/* Marco hexagonal principal */}
      <div 
        className="relative"
        style={{
          clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
        }}
      >
        {children}
      </div>
      
      {/* Refuerzos metálicos */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Marco exterior hexagonal */}
        <div 
          className="absolute inset-0 border-8 border-gray-400 opacity-90"
          style={{
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            background: 'linear-gradient(135deg, #707070 0%, #a0a0a0 25%, #606060 50%, #909090 75%, #505050 100%)',
          }}
        />
        
        {/* Refuerzos cruzados */}
        <div className="absolute inset-0">
          {/* Líneas estructurales */}
          <div className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-gray-300 via-gray-500 to-gray-300 transform -translate-x-1/2" />
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gradient-to-r from-gray-300 via-gray-500 to-gray-300 transform -translate-y-1/2" />
          
          {/* Líneas diagonales */}
          <div 
            className="absolute top-0 left-0 w-1 bg-gradient-to-br from-gray-300 via-gray-500 to-gray-300 transform rotate-45 origin-top-left"
            style={{ height: '141.42%' }}
          />
          <div 
            className="absolute top-0 right-0 w-1 bg-gradient-to-bl from-gray-300 via-gray-500 to-gray-300 transform -rotate-45 origin-top-right"
            style={{ height: '141.42%' }}
          />
        </div>
        
        {/* Tornillos en las esquinas */}
        {[
          { top: '15%', left: '15%' },
          { top: '15%', right: '15%' },
          { bottom: '15%', left: '15%' },
          { bottom: '15%', right: '15%' },
          { top: '50%', left: '5%' },
          { top: '50%', right: '5%' },
          { top: '5%', left: '50%' },
          { bottom: '5%', left: '50%' },
        ].map((position, index) => (
          <div
            key={index}
            className="absolute w-4 h-4 rounded-full bg-gradient-radial from-gray-300 to-gray-600 border-2 border-gray-700 shadow-inner"
            style={position}
          >
            {/* Cruz del tornillo */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-0.5 bg-gray-800 absolute" />
              <div className="w-0.5 h-3 bg-gray-800 absolute" />
            </div>
          </div>
        ))}
        
        {/* Biseles y reflejos metálicos */}
        <div 
          className="absolute inset-2 opacity-30"
          style={{
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 35%, rgba(255,255,255,0.6) 40%, transparent 45%)',
          }}
        />
      </div>
    </div>
  );
}