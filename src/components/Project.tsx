import React from "react";
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <h2>Breast Cancer Prediction</h2>
                <p>Developed a machine learning model that predicts whether a tumor is benign or malignant using scikit-learn. Implemented feature selection, normalization, and evaluated model accuracy through cross-validation techniques.</p>
            </div>

            <div className="project">
                <h2>Stock Prediction</h2>
                <p>Built a deep learning model using LSTM networks in TensorFlow to forecast stock prices based on historical trends. Focused on time series data preprocessing and evaluation metrics such as RMSE and MAE.</p>
            </div>

            <div className="project">
                <h2>House Price Prediction</h2>
                <p>Created a regression model that estimates property prices using key features like area, location, and amenities. Utilized pandas, numpy, and scikit-learn for data cleaning, feature engineering, and performance optimization.</p>
            </div>

            <div className="project">
                <h2>Medical Insurance Predictor</h2>
                <p>Developed a predictive model to estimate insurance costs based on factors such as age, BMI, smoking habits, and region. Focused on correlation analysis and model interpretability using linear regression and decision trees.</p>
            </div>

            <div className="project">
                <h2>Resume Selection Score</h2>
                <p>Implemented an NLP-based system that evaluates and scores resumes based on job description similarity using TF-IDF and cosine similarity. Aimed at automating the candidate shortlisting process for recruiters.</p>
            </div>

            <div className="project">
                <h2>Expense Prediction</h2>
                <p>Built a machine learning model that predicts monthly expenses based on income patterns and spending habits. Applied regression algorithms, feature scaling, and performance tracking with visualizations in Matplotlib.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;