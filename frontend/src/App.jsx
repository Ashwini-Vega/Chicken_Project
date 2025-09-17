import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Register from './Register'
import Home from './Home'
import AdminDashboard from './Admin/AdminDashboard'
import ProtectedRoute from './ProtectedRoute'  // import here
import ManagerDashboard from './Manager/ManagerDashboard'
import CashierDashboard from './Cashier/CashierDashboard'
import AddStaff from './Admin/AddStaff'
import AddBatch from './Manager/AddBatch'
import BatchesList from './Manager/BatchesList'
import LogMortality from './Manager/LogMortality'
import SuppliesList from './Manager/SuppliesList'
import AddSupply from './Manager/AddSupply'
import SellBirds from './Manager/SellBirds'
import SalesList from './Cashier/SalesList'
import AdminSaleList from './Admin/AdminSaleList'
import AdminBatchesList from './Manager/AdminBatchesList'
import AdminSuppliesList from './Admin/AdminSuppliesList'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        {/* ✅ Protected Admin Route */}
        <Route
          path='/admindashboard'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path='/adminsalelist'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSaleList />
            </ProtectedRoute>
          }
        />
         <Route
          path='/adminbatchlist'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminBatchesList />
            </ProtectedRoute>
          }
        />
         <Route
          path='/adminsupplieslist'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminSuppliesList/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/mandashboard'
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <ManagerDashboard/>
            </ProtectedRoute>
          }
        />
         <Route
          path='/sellbirds'
          element={
            <ProtectedRoute allowedRoles={['cashier']}>
              <SellBirds/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/getbirds'
          element={
            <ProtectedRoute allowedRoles={['cashier']}>
              <SalesList/>
            </ProtectedRoute>
          }
        />
          <Route
          path='/addstock'
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <AddBatch/>
            </ProtectedRoute>
          }
        />
         <Route
          path='/addsupply'
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <AddSupply/>
            </ProtectedRoute>
          }
        />
        <Route
          path='/supply'
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <SuppliesList/>
            </ProtectedRoute>
          }
        />
         <Route
          path='/batchlist'
          element={
            <ProtectedRoute allowedRoles={['manager']}>
              <BatchesList/>
            </ProtectedRoute>
          }
        />
     <Route
  path='/batches/:batchId/mortality'
  element={
    <ProtectedRoute allowedRoles={['manager']}>
      <LogMortality />
    </ProtectedRoute>
  }
/>


        <Route
          path='/cashdashboard'
          element={
            <ProtectedRoute allowedRoles={['cashier']}>
              <CashierDashboard />
            </ProtectedRoute>
          }
        />
         <Route
          path='/addstaff'
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AddStaff/>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
