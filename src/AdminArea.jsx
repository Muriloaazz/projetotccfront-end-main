import React, { useState } from 'react';
import AdminAuth from './AdminAuth';
import AdminLogin from './AdminLogin';

const AdminArea = ({ onBack }) => {
  const [isAuthorized, setIsAuthorized] = useState(false);

  const handleAuthorization = () => {
    setIsAuthorized(true);
  };

  return (
    <>
      {!isAuthorized ? (
        <AdminAuth onAuthorized={handleAuthorization} onBack={onBack} />
      ) : (
        <AdminLogin onBack={onBack} />
      )}
    </>
  );
};

export default AdminArea;