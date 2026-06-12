// import { User } from 'domain/user'
import React, { useState } from 'react'
import { useContext } from 'react'
import { useLocation, useNavigation } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { User } from '../card/card';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

type BoxProps = {
  children: React.ReactNode
}

type Context = {
  authenticated?: boolean
  user?: User | null
  updateUser?: (user: any | undefined | null) => void
}

const StoreContext = React.createContext<Context>({})
export const useStore = () => useContext(StoreContext)

export const Provider: React.FC<BoxProps> = (props: BoxProps) => {
  const [user, setUser] = useState<User | null>()
  const value = {
    authenticated: Boolean(user?.id),
    user,
    updateUser: (user: User | undefined | null) => {
      if (user == null || user == undefined) {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        localStorage.removeItem('systemConfig')
        setUser(null)
      } else {
        setUser(user)
        localStorage.setItem('user', JSON.stringify(user))
      }
    }
  }

  return (
    <StoreContext.Provider value={value}>
      <QueryClientProvider client={queryClient}>
        {props.children}
      </QueryClientProvider>
    </StoreContext.Provider>
  )
}
