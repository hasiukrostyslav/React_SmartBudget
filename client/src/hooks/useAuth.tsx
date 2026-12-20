import { getSession } from '@/services/apiAuth';
import { useQuery } from '@tanstack/react-query';

export function useAuth() {
  const {
    data: session,
    isFetching,
    isPending,
    error,
  } = useQuery({
    queryKey: ['session'],
    queryFn: getSession,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

  return { session, isFetching, isPending, error };
}
