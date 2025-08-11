/**
 * router.js - This file defines the route structure for the application.
 *
 * Author: Harish A
 * Date Created: 06-09-2024
 *
 * This file uses `createBrowserRouter` from `react-router-dom` to define the routes for the application.
 * It defines both public and private routes, ensuring that specific pages are only accessible to
 * authenticated or validated users.
 *
 * The `PrivateRoute` and `PrivateRouteResetPassword` components are used to protect routes that require
 * authentication or OTP validation.
 */

import { createBrowserRouter } from 'react-router-dom'; // For defining route structure
import HomePage from '../pages/HomePage'; // Home page component
import SignUpPage from '../pages/SignUpPage'; // Sign-up page component
import LogInPage from '../pages/LogInPage'; // Log-in page component
import ForgotPasswordPage from '../pages/ForgotPasswordPage'; // Forgot password page component
import PrivateRouteResetPassword from './PrivateRouteResetPassword'; // Importing PrivateRouteResetPassword for protected reset password route
import PrivateRoute from './PrivateRoute'; // Importing PrivateRoute to protect authenticated routes
import PublicRoute from './PublicRoute'; // Importing PublicRoute to handle routes accessible to unauthenticated users
import ResetPasswordPage from '../pages/ResetPasswordPage'; // Reset password page component
import ProfilePage from '../pages/ProfilePage';
import SchedulePaymentPage from '../pages/SchedulePaymentPage';
import ModifyNCancelPaymentComponent from '../components/schedulePaymentsComponents/ModifyNCancelPaymentComponent';
import TrackPaymentsPage from '../pages/TrackPaymentsPage';



import ManageBillsPage from '../pages/ManageBillsPage';
import AddBillPage from '../pages/AddBillPage';
import BillsOverviewSubPage from '../pages/BillsOverviewSubPage';
import PaymentScreen from '../pages/PaymentScreen';
import SnoozeReminderPage from '../pages/SnoozeReminderPage';
import UpcomingBills from '../pages/UpcomingBills';
import OverdueBills from '../pages/OverdueBills';
import BillsOverviewPage from '../pages/BillsOverviewPage';
import ReminderSettingPage from '../pages/ReminderSettingsPage';
import BillDetailsPage from '../pages/BillDetailsPage';
import EditBillPage from '../pages/EditBillPage';
import ReminderSidebar from '../pages/ReminderSidebar';
import PaymentPage from '../pages/PaymentPage';
import PaymentSuccessPage from '../pages/PaymentSuccessPage';
import IndexPage from '../pages/IndexPage';
import BillRemindersPage from '../pages/BillRemindersPage';



/**
 * Define the route structure for the application using `createBrowserRouter`.
 *
 * Routes are protected using:
 * - `PrivateRoute` for routes that require the user to be authenticated.
 * - `PrivateRouteResetPassword` for routes that require the user to have validated their OTP.
 * - `PublicRoute` for routes that should only be accessible by unauthenticated users.
 */

const router = createBrowserRouter([
	{
		path: '/',
		element: <PublicRoute element={<IndexPage/>}/>
	},
	{
	  path: '/login',
	  element: <PublicRoute element={<LogInPage />} />,
	},
	{
	  path: '/signup',
	  element: <PublicRoute element={<SignUpPage />} />,
	},
	{
	  path: '/forgot-password',
	  element: <PublicRoute element={<ForgotPasswordPage />} />,
	},
	{
	  path: '/forgot-password/new',
	  element: <PrivateRouteResetPassword element={<ResetPasswordPage />} />,
	},
	{
	  path: '/profile',
	  element: <PrivateRoute element={<ProfilePage />} />,
	},
	{
	  path: '/home',
	  element: <PrivateRoute element={<HomePage />} />,
	},
	{
	  path: '/manage-bills',
	  element: <PrivateRoute element={<ManageBillsPage />} />,
	},
	{
	  path: '/add-bill',
	  element: <PrivateRoute element={<AddBillPage />} />,
	},
	{
	  path: '/bill-overview',
	  element: <PrivateRoute element={<BillsOverviewPage />} />,
	},
	{
	  path: '/bill-overview-subpage',
	  element: <PrivateRoute element={<BillsOverviewSubPage />} />,
	},
	{
	  path: '/edit-bill',
	  element: <PrivateRoute element={<EditBillPage />} />,
	},
	{
	  path: '/payment',
	  element: <PrivateRoute element={<PaymentScreen />} />,
	},
	{
	  path: '/snooze-reminder',
	  element: <PrivateRoute element={<SnoozeReminderPage />} />,
	},
	{
	  path: '/upcoming-bill',
	  element: <PrivateRoute element={<UpcomingBills />} />,
	},
	{
	  path: '/overdue-bill',
	  element: <PrivateRoute element={<OverdueBills />} />,
	},
	{
	  path: '/reminder',
	  element: <PrivateRoute element={<ReminderSettingPage />} />,
	},
	{
	  path: '/bill-details/:id',
	  element: <PrivateRoute element={<BillDetailsPage />} />,
	},
	{
	  path: '/reminder-settings/:id',
	  element: <PrivateRoute element={<ReminderSidebar />} />,
	},
	{
	  path: '/payment/:billId',
	  element: <PrivateRoute element={<PaymentPage />} />,
	},
	{
	  path: '/payment-success',
	  element: <PrivateRoute element={<PaymentSuccessPage />} />,
	},
	{
	  path: 'schedule-payments',
	  element: <PrivateRoute element={<SchedulePaymentPage />} />,
	},
	
	{
	  path: 'modify-payment',
	  element: <PrivateRoute element={<ModifyNCancelPaymentComponent />} />,
	},
	{
	  path: 'track-payments',
	  element: <PrivateRoute element={<TrackPaymentsPage />} />,
	},
	{
		path: 'bill-reminders',
		element: <PrivateRoute element={<BillRemindersPage />}/>
	  },
	
  ]);
  

export default router;
