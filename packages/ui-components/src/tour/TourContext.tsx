import React, { createContext, useContext, useState, useCallback } from 'react';
import { CallBackProps, STATUS } from 'react-joyride';
import Joyride from 'react-joyride';
import { TourId, tours } from './tours';

interface TourContextType {
  startTour: (tourId?: TourId) => void;
  stopTour: () => void;
  isRunning: boolean;
  currentTourId: TourId | null;
}

const TourContext = createContext<TourContextType | undefined>(undefined);

export function TourProvider({ children }: { children: React.ReactNode }) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTourId, setCurrentTourId] = useState<TourId | null>(null);

  const startTour = useCallback((tourId?: TourId) => {
    if (tourId && tours[tourId]) {
      setCurrentTourId(tourId);
      setIsRunning(true);
    }
  }, []);

  const stopTour = useCallback(() => {
    setIsRunning(false);
    setCurrentTourId(null);
  }, []);

  const handleTourCallback = useCallback(
    (data: CallBackProps) => {
      const { status } = data;
      if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
        stopTour();
      }
    },
    [stopTour],
  );

  return (
    <TourContext.Provider
      value={{
        startTour,
        stopTour,
        isRunning,
        currentTourId,
      }}
    >
      {children}
      {currentTourId && (
        <AppTour
          tourId={currentTourId}
          isRunning={isRunning}
          onCallback={handleTourCallback}
        />
      )}
    </TourContext.Provider>
  );
}

export function useTour() {
  const context = useContext(TourContext);
  if (!context) {
    throw new Error('useTour must be used within TourProvider');
  }
  return context;
}

// AppTour component
function AppTour({
  tourId,
  isRunning,
  onCallback,
}: {
  tourId: TourId;
  isRunning: boolean;
  onCallback: (data: CallBackProps) => void;
}) {
  return (
    <Joyride
      steps={tours[tourId]}
      run={isRunning}
      continuous
      showProgress
      showSkipButton
      callback={onCallback}
      styles={{
        options: {
          primaryColor: '#ffd700',
          zIndex: 10000,
        },
        tooltip: {
          borderRadius: '12px',
          padding: '20px',
        },
        tooltipContainer: {
          textAlign: 'left',
        },
        tooltipTitle: {
          fontSize: '18px',
          fontWeight: 600,
          marginBottom: '12px',
        },
        tooltipContent: {
          fontSize: '14px',
          lineHeight: '1.6',
          padding: '8px 0',
        },
        buttonNext: {
          backgroundColor: '#ffd700',
          color: '#1a1a1a',
          fontWeight: 600,
          borderRadius: '8px',
          padding: '10px 20px',
          fontSize: '14px',
        },
        buttonBack: {
          color: '#333',
          borderRadius: '8px',
          padding: '10px 20px',
          fontSize: '14px',
        },
        buttonSkip: {
          color: '#6c757d',
          borderRadius: '8px',
          padding: '10px 20px',
          fontSize: '14px',
        },
      }}
      locale={{
        back: 'Atrás',
        close: 'Cerrar',
        last: 'Finalizar',
        next: 'Siguiente',
        skip: 'Saltar',
        nextLabelWithProgress: 'Siguiente (Paso {step} de {steps})',
      }}
    />
  );
}
