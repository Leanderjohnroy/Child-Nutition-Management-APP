// import { ProgressBar } from 'react-bootstrap';
import ProgressBar from 'react-bootstrap/ProgressBar';

export function NutritionProgress({ label, percentage }) {
    console.log(typeof(percentage));
    
    return (
        <div style={{ marginBottom: '25px' }}>
            
            <h5>{label}</h5>
            
            <ProgressBar now={Number(percentage)} label={`${percentage}%`} variant={percentage >= 100 ? 'success' : 'primary'} />

 
            
        </div>
    );
}