
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const useEmailConfirmation = () => {
  const { toast } = useToast();

  useEffect(() => {
    // Check if this is an email confirmation redirect
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const accessToken = hashParams.get('access_token');
    const type = hashParams.get('type');
    
    if (type === 'signup' && accessToken) {
      toast({
        title: "Email confirmed!",
        description: "Your email has been confirmed. You can now sign in.",
      });
      // Clear the hash from URL
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [toast]);
};

export default useEmailConfirmation;
