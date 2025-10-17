import React, { use } from 'react';
import { AuthContext } from '../../contexts/AuthContext.jsx/AuthContext';

const Home = () => {
  const authInfo = use(AuthContext);
  console.log(authInfo);
    return (
        <div>
          <h2>This is HOme</h2>  
        </div>
    );
};

export default Home;