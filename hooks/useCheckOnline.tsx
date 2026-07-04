import * as Network from "expo-network";
import { useEffect, useState } from "react";

export const useCheckOnline = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkConnection = async () => {
      try {
        const state = await Network.getNetworkStateAsync();
        if (isMounted) {
          setIsOnline(state.isConnected === true && state.isInternetReachable !== false);
        }
      } catch {
        if (isMounted) setIsOnline(false);
      }
    };

    checkConnection();


    const interval = setInterval(checkConnection, 3000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return isOnline;
};
