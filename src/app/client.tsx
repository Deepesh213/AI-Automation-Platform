'use client'

 
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { useTRPC } from '../trpc/client';
 
export const Client = () => {

    const trpc = useTRPC();
    const {data:users} = useSuspenseQuery(trpc.getUsers.queryOptions());

    return(
        <div className= "flex items-center justify-center min-h-screen">
            Client: {JSON.stringify(users)}
        </div>
    );

}