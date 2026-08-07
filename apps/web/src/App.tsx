import {Navigate, Route, Routes} from 'react-router'

import './App.css'

import AuthRoutes from "@/hoc/AuthRoutes";
import Register from "@pages/Register";
import Login from "@pages/Login";
import {ChakraProvider, createSystem, defaultConfig, defineConfig} from "@chakra-ui/react";
import Homepage from "@pages/Homepage";
import {Toaster} from "@components/ui/toaster.tsx";

const config = defineConfig({
    theme: {
        tokens: {
            colors: {
                primary: { value: '#f5e6c8' },
                secondary: { value: '#a8b5a2' },
            }
        },
        semanticTokens: {
            colors: {
                bg: {
                    DEFAULT: {
                        value: {
                            base: "{colors.primary}",
                            _dark: "{colors.secondary}",
                        }
                    },
                    primary: {
                        value: {
                            base: "{colors.primary}",
                            _dark: "{colors.secondary}",
                        }
                    },
                    secondary: {
                        value: {
                            base: "{colors.primary}",
                            _dark: "{colors.secondary}",
                        }
                    },
                }
            }
        }
    }
})

const system = createSystem(defaultConfig, config)

function App() {

  return (
      <ChakraProvider value={system}>
          <Routes>
              <Route index path='/' element={<Register />} />
              <Route path='/login' element={<Login />} />

              <Route element={<AuthRoutes />}>
                  <Route path='/homepage' element={<Homepage />} />
              </Route>

              <Route path="*" element={<Navigate to="/"/>} />
          </Routes>
          <Toaster />
      </ChakraProvider>
  )
}

export default App
