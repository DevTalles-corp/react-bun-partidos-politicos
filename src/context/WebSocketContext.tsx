import { createContext, useState, type ReactNode } from 'react';

type ConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

interface WebSocketContextState {
  status: ConnectionStatus;
}

// eslint-disable-next-line react-refresh/only-export-components
export const WebSocketContext = createContext({} as WebSocketContextState);

interface Props {
  children: ReactNode;
  url: string;
}

export const WebSocketProvider = ({ children, url }: Props) => {
  const [status, setStatus] = useState<ConnectionStatus>('connecting');

  return (
    <WebSocketContext
      value={{
        status: status,
      }}
    >
      {children}
    </WebSocketContext>
  );
};
