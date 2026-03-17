import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import CardLayout from './CardLayout.tsx'
import ReviewShift from './ReviewShift.tsx'
import GreatDefault from './GreatDefault.tsx'
import GreatSelected from './GreatSelected.tsx'
import ThankYouV2 from './ThankYouV2.tsx'
import GoodDefault from './GoodDefault.tsx'
import IssueDefault from './IssueDefault.tsx'
import IssueSelected from './IssueSelected.tsx'
import AdditionalDetails from './AdditionalDetails.tsx'
import Recap from './Recap.tsx'
import ThankYou from './ThankYou.tsx'
import SafetyConcern from './SafetyConcern.tsx'
import SafetyReview from './SafetyReview.tsx'

const router = createBrowserRouter([
  {
    element: <CardLayout />,
    children: [
      { path: '/', element: <ReviewShift /> },
      { path: '/great', element: <GreatDefault /> },
      { path: '/great/selected', element: <GreatSelected /> },
      { path: '/thank-you-v2', element: <ThankYouV2 /> },
      { path: '/good', element: <GoodDefault /> },
      { path: '/issues', element: <IssueDefault /> },
      { path: '/issues/selected', element: <IssueSelected /> },
      { path: '/issues/details', element: <AdditionalDetails /> },
      { path: '/issues/recap', element: <Recap /> },
      { path: '/thank-you', element: <ThankYou /> },
      { path: '/safety', element: <SafetyConcern /> },
      { path: '/safety/review', element: <SafetyReview /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
