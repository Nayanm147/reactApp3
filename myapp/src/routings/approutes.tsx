import { Routes, Route, Navigate } from 'react-router-dom';
import Home from '../components/home'
import About from '../components/about' 

const AppRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                {/* Fallback to home for any unmatched path */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}
export default AppRoutes;
          