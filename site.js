const $=s=>document.querySelector(s),gh="https://github.com/Sameer20040/";
$('.social b').insertAdjacentHTML('beforebegin','<a href="https://www.linkedin.com/in/sameer-gandhi-68b42923a/" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 11v6m0-10v.3M11 11v6m0-3c0-4 6-5 6 0v3" stroke-width="2.4"/></svg></a>')
const projects=[
["Hybrid Semantic Search Engine","Searches 200,000+ Wikipedia articles in under 100 ms by combining BM25 keyword matching with Sentence-BERT embeddings and FAISS.","NLP","Semantic-Search-Engine"],
["ML Regression Prediction Platform","Teams can upload CSV files and generate forecasts in Streamlit. Random Forest improved RMSE by over 15% against the baseline.","ML","ml-regression-app"],
["Customer Segmentation","Grouped over 2,000 customers into five segments with K-Means and visualized them with PCA. The silhouette score reached 0.82.","ML","Customer-Segmentation-app"],
["Glacial Lake Detection","Uses machine learning to detect glacial lakes and track changes in their extent over time.","Vision","Glacier-lake-AI"],
["AutoML Studio","A Streamlit workspace that detects the prediction task from uploaded data and compares candidate models.","ML","AutoML_Project"],
["Customer Churn Prediction","A neural network predicts churn alongside a salary regression task, with preprocessing pipelines and a Gradio interface.","ML","Customer_churn_ann"],
["Next Word Generator","Predicts the next word from a text prompt.","NLP","Next_word_generator"],
["Student Performance Prediction","An end-to-end student score prediction app covering exploratory analysis, training and Flask deployment.","ML","Student-score-prediction-ml-app"],
["Forest Fire Prediction","A prediction pipeline built around Algerian forest fire data, from feature engineering through deployment.","ML","algerianfireforest"],
["Disaster Ready","A Streamlit hackathon project focused on disaster preparedness.","Apps","MUJ-HACKATHON"]]
function show(category){
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
 $('#cards').innerHTML=projects.filter(p=>category==='All'||category===p[2]).map(([name,desc,type,url])=>'<article><h3>'+name+'</h3><p>'+desc+'</p>'+(url?'<a href="'+gh+url+'">View on GitHub</a>':'')+'</article>').join('')
}
for(let c of ['All',...new Set(projects.map(p=>p[2]))]){let b=document.createElement('button');b.textContent=c;b.onclick=()=>show(c);$('.filters').append(b)}show('All')
const skills={
'Languages':'Python,SQL,C++,HTML',
'Data science':'Data wrangling,Exploratory data analysis,Statistical modelling,Feature engineering,Predictive modelling,Data visualization,ETL pipelines,Model evaluation,Matplotlib,Seaborn,Plotly,Pandas,NumPy,SciPy',
'Machine learning':'Classification,Regression,Clustering,Hyperparameter tuning,Scikit-learn,Random Forest,Decision Trees,Logistic Regression,K-Means,PCA,XGBoost,LightGBM,CatBoost,SHAP,Optuna,ONNX',
'Deep learning & NLP':'PyTorch,TensorFlow,Keras,CNN,RNN,LSTM,GAN,OpenCV,Hugging Face Transformers,OpenAI API,BERT,Sentence-BERT,FAISS,spaCy,NLTK,LangChain,LangGraph,Attention,Tokenization,Embeddings',
'Backend & databases':'FastAPI,Flask,Streamlit,Gradio,REST APIs,SQLAlchemy,Celery,JWT,MySQL,PostgreSQL,Redis,SQLite,Alembic',
'Deployment & tools':'Git,GitHub,GitHub Actions,Docker,Docker Compose,Google Cloud,AWS EC2,AWS S3,MLflow,Prometheus,CI/CD,pytest,Jupyter,Google Colab,VS Code,Agile/Scrum'}
for(let [title,list] of Object.entries(skills))$('#skills').insertAdjacentHTML('beforeend','<div class="row"><h3>'+title+'</h3><div class="tags">'+list.split(',').map(t=>'<em>'+t+'</em>').join('')+'</div></div>')
$('#explore').onclick=()=>$('dialog').showModal()
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('#menu').click()}
function highlight(){let id=[...document.querySelectorAll('section')].filter(s=>s.getBoundingClientRect().top<150).pop()?.id;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id))}
onscroll=highlight;highlight()
const canvas=$('canvas'),ctx=canvas.getContext('2d'),motion=$('#motion')
let w,h,t=0,last=0,move=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches
const stars=Array.from({length:540},()=>[Math.random(),Math.random(),Math.random()])
function resize(){w=canvas.clientWidth;h=canvas.clientHeight;let d=Math.min(devicePixelRatio,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);paint()}
function paint(){
ctx.clearRect(0,0,w,h)
let mobile=w<=760, left=mobile?0:w*.315,width=w-left,mid=mobile?h-107:h*.5,amp=mobile?86:h*.355
ctx.globalCompositeOperation='lighter'
for(let [x,y,s] of stars){ctx.fillStyle='rgba(95,160,255,'+s*.65+')';ctx.fillRect(left+x*width,mid+(y-.5)*amp*2.6,s*2,s*2)}
let rows=mobile?45:92,cols=Math.round(width/5)
for(let j=0;j<rows;j++){
let v=j/rows,phase=t*.65+v*4
ctx.fillStyle=v<.52?'#4089ff':'#3973ff'
for(let k=0;k<=cols;k++){
let u=k/cols,x=left+width*u
let y=mid+amp*(.76*Math.sin(7.6*u+v*2.9+.38*Math.sin(t)+move)*Math.sin(3*u+.1)+.31*Math.cos(11*u-4*v+.6*Math.cos(t))+.68*(v-.5)+.19*Math.sin(13*v+u*4+t*.4))
let a=(mobile?1:Math.min(1,u*u*3.8))*(.37+.29*Math.cos(phase+u*6)+.31*v)
ctx.globalAlpha=Math.max(.01,a);let size=.8+1.55*v+.44*Math.cos(phase+u*9)
ctx.fillRect(x,y,size,size)
}}
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
}
function frame(now){if(!paused&&now-last>32&&scrollY<h+90){t+=.017;last=now;paint()}if(!paused)requestAnimationFrame(frame)}
function update(){document.body.classList.toggle('paused',paused);motion.textContent=paused?'▷':'Ⅱ';motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');if(!paused)requestAnimationFrame(frame)}
motion.onclick=()=>{paused=!paused;update()}
$('#home').onpointermove=e=>{move=(e.clientY/innerHeight-.5)*.33}
onresize=resize;resize();update()
