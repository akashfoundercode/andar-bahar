// Connect the selected page to the shared layout used for viewport sizing and the game backdrop.
import GameLayout from '../layouts/GameLayout'
import GamePage from '../pages/Game/GamePage'

export default function AppRoutes() {
  return (
    <GameLayout>
      <GamePage />
    </GameLayout>
  )
}
