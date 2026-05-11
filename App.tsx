import { PaperProvider } from "react-native-paper"
import ReactQueryProvider from "./src/contexts/ReactQueryProvider"
import OffsetProvider from "./src/libraries/offset/OffsetsProvider"
import AppProvider from "./src/libraries/project-provider/AppProvider"

const App = () => {
  return (
    <ReactQueryProvider>
      <OffsetProvider>
        <PaperProvider>
          <AppProvider>
            App toggled
          </AppProvider>
        </PaperProvider>
      </OffsetProvider>
    </ReactQueryProvider>
  )
}

export default App