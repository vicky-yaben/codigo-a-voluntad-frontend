import NavigationFeedback from '../components/ui/NavigationFeedback'
import { Outlet } from 'react-router'
import AppHeader from '../components/navigation/AppHeader'

export default function MainLayout() {
  return (
    <>
      <AppHeader />
      <Outlet />
      <NavigationFeedback />
    </>
  )
}
