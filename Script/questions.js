const questionList = [
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is science?",
        answer: "Science is the systematic study of the natural world through observation, experimentation and evidence."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is a scientific model?",
        answer: "A scientific model is a simplified representation of a real system."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is an assumption in a scientific model?",
        answer: "An assumption is something deliberately accepted or ignored to simplify a model."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What does SI stand for?",
        answer: "SI stands for International System of Units."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is the SI unit of mass?",
        answer: "Kilogram (kg)."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What does a scientific law describe?",
        answer: "A scientific law describes a regular pattern observed in nature."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is a scientific theory?",
        answer: "A scientific theory is a well-tested, evidence-based explanation of natural phenomena."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is a scientific prediction?",
        answer: "A scientific prediction is an expectation about what may happen based on evidence and existing knowledge."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "What is estimation?",
        answer: "Estimation is finding an approximate value rather than an exact one."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "short",
        question: "Name any three major branches of science.",
        answer: "Physics, Chemistry and Biology."
    },

    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why do scientists use models?",
        answer: "Scientists use models to simplify complex systems, focus on important details and understand how things work more easily."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why are some details ignored while creating a scientific model?",
        answer: "Some details are ignored because they are not important for the particular problem being studied. This makes the model simpler and easier to understand."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why are standard units important in science?",
        answer: "Standard units ensure that measurements are understood uniformly everywhere. They also make scientific results easier to compare and reduce confusion."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "How does mathematics help scientists?",
        answer: "Mathematics helps scientists express relationships between physical quantities using symbols, equations and numerical values."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Differentiate between a scientific law and a scientific theory.",
        answer: "A scientific law describes a regular pattern in nature, whereas a scientific theory explains why that pattern occurs."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why is a scientific theory not simply a guess?",
        answer: "A scientific theory is supported by extensive observations, experiments and evidence. It is a well-tested explanation of natural phenomena."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "How can a scientific prediction be tested?",
        answer: "A prediction can be tested by making observations, collecting measurements and comparing the results with what was predicted."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why can scientific predictions sometimes be incorrect?",
        answer: "Predictions may be incorrect because of incomplete information, inaccurate measurements or limitations in the models being used."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why is estimation useful in science?",
        answer: "Estimation helps scientists obtain approximate values quickly and check whether a calculated result is reasonable."
    },
    {
        chapter: 1,
        difficulty: "easy",
        length: "medium",
        question: "Why do different branches of science work together?",
        answer: "Many real-world problems involve several scientific concepts. Different branches contribute their knowledge to understand and solve these problems."
    },

    {
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Explain how observation helps in the development of scientific knowledge.",
    answer: "Observation is the starting point of scientific investigation. By carefully observing natural phenomena, scientists identify patterns, ask questions and develop ideas. These observations can lead to hypotheses, experiments and new scientific explanations."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Explain the importance of scientific models with a suitable example.",
    answer: "Scientific models help us understand complex systems by representing them in a simplified form. For example, a globe represents Earth and helps us understand its shape, continents and oceans. Although a model may not show every detail, it helps us focus on the features relevant to our study."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "How are scientific theories developed?",
    answer: "Scientific theories develop through repeated observations, investigations and experiments. Scientists collect evidence, identify patterns and propose explanations. These explanations are tested against further evidence and refined when necessary. A well-supported explanation becomes a scientific theory."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Explain why scientific knowledge is considered open to change.",
    answer: "Scientific knowledge is based on available evidence. When new observations or experimental results provide better explanations, existing ideas may be modified or replaced. This continuous improvement helps science become more accurate and reliable."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "How do scientific laws and theories contribute to our understanding of nature?",
    answer: "Scientific laws describe patterns and relationships observed in nature, while scientific theories explain the reasons behind natural phenomena. Together, they help scientists understand, describe and predict how the natural world behaves."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Why is it important to use standard units while performing scientific experiments?",
    answer: "Standard units provide a common system for measuring physical quantities. They allow scientists from different places to communicate their results, compare measurements and reproduce experiments without confusion. The SI system provides internationally accepted standard units."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Explain the role of mathematics in scientific investigations.",
    answer: "Mathematics helps scientists represent observations numerically, calculate physical quantities and identify relationships between variables. Equations and graphs make scientific information easier to analyse and help scientists make predictions."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "How does estimation help in everyday scientific activities?",
    answer: "Estimation allows us to find approximate values without performing detailed measurements. It saves time and helps us judge whether a result is reasonable. For example, estimating the height of a building can give us a useful approximate value before measuring it precisely."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Explain how Physics, Chemistry and Biology are interconnected.",
    answer: "Physics, Chemistry and Biology are interconnected because natural phenomena often involve concepts from multiple branches. Physics explains energy and forces, Chemistry studies substances and their reactions, and Biology studies living organisms. Understanding many biological and chemical processes also requires knowledge of physics."
},
{
    chapter: 1,
    difficulty: "easy",
    length: "long",
    question: "Why should scientific conclusions be based on evidence rather than personal opinions?",
    answer: "Evidence provides observable and testable support for scientific conclusions. Personal opinions may be influenced by beliefs or assumptions and may not be accurate. Using evidence makes scientific explanations more objective, reliable and open to verification."
},

{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "What is the difference between observation and inference?",
    answer: "Observation involves collecting information using our senses or instruments, while inference is a conclusion drawn from observations."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "Why must scientific models have limitations?",
    answer: "Models simplify reality by excluding details that are unnecessary for a particular purpose."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "Can a scientific theory become a scientific law?",
    answer: "No. A theory explains natural phenomena, whereas a law describes observed patterns. They serve different purposes."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "Why should a scientific hypothesis be testable?",
    answer: "A testable hypothesis can be examined through observations or experiments to evaluate its validity."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "What is the importance of repeatability in scientific experiments?",
    answer: "Repeatability helps verify results and determine whether observations are consistent."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "How can inaccurate measurements affect scientific results?",
    answer: "Inaccurate measurements can lead to incorrect calculations, conclusions and predictions."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "Why are graphs useful in scientific investigations?",
    answer: "Graphs visually represent data and help identify patterns and relationships between variables."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "What is the difference between an exact value and an estimated value?",
    answer: "An exact value is precise, whereas an estimated value is an approximation."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "Why is scientific communication important?",
    answer: "It allows scientists to share findings, verify results and build upon one another's research."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "short",
    question: "How does interdisciplinary science help solve complex problems?",
    answer: "It combines knowledge from different scientific branches to provide a more complete understanding of complex problems."
},

{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "A student observes that a metal spoon becomes warm when placed in hot water. Identify the observation and give a possible inference.",
    answer: "The observation is that the spoon becomes warm after being placed in hot water. A possible inference is that heat has been transferred from the water to the spoon."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "Why might two scientific models of the same object be different?",
    answer: "Different models may focus on different properties or purposes. For example, a globe represents Earth's shape, while a map focuses on geographical details. Both represent Earth but provide different information."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "A scientist develops a theory based on experimental evidence. Why should the theory still be open to modification?",
    answer: "Future experiments may provide new evidence that improves or challenges the existing explanation. Scientific theories must remain open to modification so that scientific knowledge can develop."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "How can a scientific law help scientists make predictions?",
    answer: "A scientific law describes a consistent relationship or pattern in nature. Scientists can use this relationship to predict outcomes under similar conditions."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "Why is repeating an experiment not always enough to prove that a scientific explanation is correct?",
    answer: "Repeated experiments provide stronger evidence, but they may not account for every possible condition. Additional experiments, observations and independent verification are needed to evaluate an explanation thoroughly."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "How can assumptions make a scientific model both useful and limited?",
    answer: "Assumptions simplify complex situations and make models easier to use. However, ignoring certain factors can make a model less accurate when applied to situations where those factors are important."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "Why should scientists distinguish between correlation and cause-and-effect relationships?",
    answer: "Two quantities may change together without one directly causing the other. Scientists must investigate additional factors and perform suitable tests before concluding that one causes the other."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "How does using SI units improve the reliability of scientific communication?",
    answer: "SI units provide internationally accepted measurement standards. This allows scientists to understand, compare and reproduce measurements without confusion caused by different local units."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "A student estimates the length of a classroom before measuring it accurately. How can the estimate be useful?",
    answer: "The estimate provides an approximate idea of the classroom's length. After measuring it, the student can compare both values to judge the accuracy of the estimate and identify any large differences."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "medium",
    question: "Explain why studying a natural phenomenon may require knowledge from multiple branches of science.",
    answer: "Natural phenomena often involve several interconnected processes. For example, understanding photosynthesis requires Biology to study the plant, Chemistry to understand the reactions and Physics to explain the role of light energy."
},

{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "A scientist wants to study the motion of a cricket ball after it is hit. Explain which factors should be included in a simple model and which can initially be ignored.",
    answer: "The model should include the mass of the ball, its initial speed and direction because these factors strongly affect its motion. Details such as the colour of the ball, the brand of the bat and the grass on the field can be ignored. Air resistance and spin may also be ignored in a simple model, although they can be included in a more detailed model."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "Explain how scientific models can become more accurate over time.",
    answer: "Scientific models begin with simplifications and assumptions to make complex systems easier to understand. When observations or experiments reveal that ignored factors are important, scientists can include those factors in the model. This gradually makes the model more detailed and accurate for a wider range of situations."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "A weather prediction based on dark clouds turns out to be incorrect. Explain how the prediction could have been made more scientifically reliable.",
    answer: "The prediction should be based on measurable evidence rather than appearance alone. Information such as humidity, temperature, wind speed, wind direction and past weather patterns should be considered. These measurements can be compared with conditions observed before previous rainfall to make a more reliable prediction."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "Explain how observations, measurements and mathematical relationships work together in scientific investigations.",
    answer: "Scientists begin by observing natural phenomena and identifying patterns. They measure relevant quantities to collect reliable numerical data. Mathematics is then used to express relationships between these quantities through equations and graphs. These relationships help scientists understand phenomena, test ideas and make predictions."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "Why is using incorrect measurement units potentially dangerous in scientific and technological applications? Explain with an example.",
    answer: "Incorrect units or unit conversions can produce serious calculation errors because different units represent different quantities of measurement. For example, an aircraft once experienced a fuel shortage because of a confusion between pounds and kilograms during fuel calculations. Using standard SI units helps prevent such errors."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "A scientific theory successfully explains several observations but fails to predict the result of a new experiment. What should scientists do, and why?",
    answer: "Scientists should examine the experimental conditions, measurements and assumptions of the existing theory. They should investigate the new evidence and determine whether the theory needs modification or a different explanation. Scientific ideas are always open to improvement because new evidence can reveal their limitations."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "Explain the relationship between scientific laws, theories and principles, using suitable examples.",
    answer: "Scientific laws describe regular patterns observed in nature, often using mathematical relationships. Theories provide evidence-based explanations for why natural phenomena occur. Principles are broad ideas that help us understand situations. For example, Newton's laws describe patterns of motion, atomic theory explains the formation of molecules, and conservation of energy is a principle applied in many situations."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "How can estimation help identify errors in scientific calculations? Explain with a suitable example.",
    answer: "Estimation provides an approximate value that can be compared with a calculated result. If the calculated value is extremely different from the estimated value, it may indicate an error in the calculation or the units used. For example, if a classroom's length is estimated to be around 10 metres but a calculation gives 500 metres, the result should be checked."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "Explain why studying a complex real-world problem often requires knowledge from several scientific disciplines.",
    answer: "Real-world problems usually involve multiple interconnected processes that cannot be fully understood through one branch of science. For example, understanding climate change requires Physics to study heat and energy, Chemistry to study atmospheric gases, Biology to study effects on living organisms and Earth science to study the planet's systems. Mathematics also helps analyse the collected data."
},
{
    chapter: 1,
    difficulty: "medium",
    length: "long",
    question: "How does scientific thinking help people evaluate claims and information encountered in everyday life?",
    answer: "Scientific thinking encourages people to question claims, examine evidence and distinguish measurable facts from unsupported opinions. People can investigate whether a claim has a reasonable scientific explanation, look for relevant observations and compare it with established knowledge. This helps prevent the acceptance of misleading information."
},

{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why is a model that ignores certain details not necessarily an inaccurate model?",
    answer: "Because it may deliberately ignore irrelevant details while accurately representing the factors important to the particular problem."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why can a more detailed scientific model sometimes be less useful than a simpler one?",
    answer: "A more detailed model may introduce unnecessary complexity when the additional details do not affect the question being studied."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "What should scientists reconsider when a prediction does not match observations?",
    answer: "They should reconsider their assumptions, models and measurements."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why is a scientific theory not considered permanently final?",
    answer: "New evidence or more precise measurements may reveal limitations in its explanation."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "How can a scientific equation represent more than a mathematical calculation?",
    answer: "It can express a relationship between physical quantities and describe how a natural phenomenon behaves."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why should the reliability of a scientific prediction depend on the quality of its underlying model?",
    answer: "An inaccurate or incomplete model may produce predictions that do not match real-world observations."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why is scientific evidence more reliable than an explanation based solely on personal belief?",
    answer: "Scientific evidence can be observed, measured and independently examined, whereas personal beliefs may lack testable support."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why might the same scientific model be suitable for one situation but unsuitable for another?",
    answer: "Its assumptions and simplifications may be valid under certain conditions but fail under different conditions."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "How does interdisciplinary research challenge the traditional division of science into separate branches?",
    answer: "It demonstrates that natural phenomena and real-world problems often involve interconnected concepts from multiple branches."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "short",
    question: "Why is approximate reasoning valuable even when precise measurements are available?",
    answer: "It provides a quick way to judge whether calculated results are reasonable and helps identify possible errors."
},

{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "A scientist creates two models of the same falling object. One ignores air resistance, while the other includes it. Explain why both models can be scientifically useful.",
    answer: "The simpler model helps understand the basic effect of gravity without unnecessary complications. The more detailed model gives a better representation of actual motion when air resistance significantly affects the object. Their usefulness depends on the purpose and conditions of the investigation."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "A prediction repeatedly matches observations under certain conditions but fails under different conditions. What does this suggest about the model being used?",
    answer: "It suggests that the model is reliable within a limited range of conditions but has limitations outside that range. Its assumptions may not hold in the new situation, so additional factors may need to be considered."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "Why is it important to distinguish between the accuracy of a model and its usefulness?",
    answer: "A model may not represent every detail of reality but can still be useful for answering a specific question. Accuracy describes how closely it represents the relevant features of a system, while usefulness depends on whether it helps achieve the intended purpose."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "A student claims that a scientific theory is weaker than a scientific law because theories are not yet proven. Explain why this statement is incorrect.",
    answer: "Scientific theories are not untested guesses. They are evidence-based explanations developed through extensive investigation. Laws describe observed patterns, while theories explain them. They serve different purposes and are not simply different levels of scientific certainty."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "How can using mathematical relationships help scientists identify whether their understanding of a natural phenomenon is incomplete?",
    answer: "Mathematical relationships allow scientists to make predictions that can be compared with observations. If the predicted results consistently differ from measured results, scientists may need to examine their assumptions, measurements or understanding of the phenomenon."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "A scientist estimates a quantity using two independent methods and obtains approximately similar results. Why does this increase confidence in the estimate?",
    answer: "Agreement between independent methods suggests that the estimate is reasonable and is less likely to depend on an error in one particular method. However, further measurements may still be required for greater precision."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "Why is it scientifically incorrect to reject a claim simply because it contradicts an established scientific explanation?",
    answer: "Scientific explanations must remain open to examination. A contradictory claim should be tested using reliable evidence and measurements. If strong evidence supports it, scientists must investigate whether the existing explanation needs modification."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "Explain how the choice of relevant quantities changes when a scientist investigates the same object for different purposes.",
    answer: "Different investigations focus on different properties. For example, when studying a cricket ball's trajectory, speed, direction and mass are important. When studying its material properties, composition and structure become more relevant. Therefore, the quantities included depend on the question being investigated."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "A weather forecast uses temperature, humidity, pressure and wind measurements but still turns out to be incorrect. Does this mean the scientific method has failed? Explain.",
    answer: "No. Weather involves many changing and interconnected factors. Measurements and models can provide reliable predictions without guaranteeing perfect accuracy. When predictions fail, scientists examine the models and available evidence to improve future forecasts."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "medium",
    question: "How does the development of scientific knowledge demonstrate the importance of collaboration across generations and cultures?",
    answer: "Scientific knowledge develops as researchers share observations, methods and results. Scientists build upon earlier discoveries, test existing explanations and contribute new evidence. Contributions from different generations and cultures help improve our understanding of the natural world."
},

{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A scientist creates a mathematical model to predict the motion of a vehicle but ignores friction and air resistance. The predictions work well at low speeds but become inaccurate at high speeds. Explain why this happens and how the model can be improved.",
    answer: "The model ignores friction and air resistance, which may have relatively small effects at low speeds but become increasingly significant at higher speeds. As a result, the simplified model becomes less accurate. It can be improved by including relevant resistive forces and considering how they change with speed. This demonstrates that the usefulness of a scientific model depends on its assumptions and the conditions under which it is applied."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A scientific explanation successfully describes several observations. Later, a new experiment produces results that contradict it. Explain why scientists should not immediately reject either the explanation or the experimental results.",
    answer: "Scientists should first examine the experimental procedure, instruments, measurements and assumptions involved. Experimental errors or previously ignored factors may explain the disagreement. If the results are reliable and repeatable, they may reveal limitations in the existing explanation. Scientists must then investigate further and modify or replace the explanation if necessary. Both existing knowledge and new evidence should be evaluated scientifically."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A student argues that scientific laws are more reliable than scientific theories because laws describe facts while theories are only explanations. Analyse this argument and explain the actual difference between the two.",
    answer: "The argument is incorrect because scientific theories are not guesses or weak explanations. Both scientific laws and theories are supported by evidence and scientific investigation. A law describes an observed pattern or relationship in nature, whereas a theory explains the underlying reasons for natural phenomena. They perform different roles in science and are not simply different stages of scientific development."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A student estimates the height of a building to be 30 metres, while another estimates it to be 300 metres. Explain how scientific reasoning and estimation can help determine which estimate is more reasonable without measuring the building directly.",
    answer: "The estimates can be evaluated using known reference values and comparisons. For example, an ordinary floor in a building is approximately 3 metres high. A building with around ten floors would therefore be expected to have a height of roughly 30 metres. A height of 300 metres would suggest a much taller structure. Such comparisons help identify unreasonable estimates before performing precise measurements."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "Why is it important for scientists to identify the limitations of their models before using them to make predictions? Explain with an example.",
    answer: "Every scientific model is based on certain assumptions and simplifications. If scientists ignore its limitations, they may apply it under conditions where those assumptions are no longer valid, producing inaccurate predictions. For example, a model of falling objects that ignores air resistance may work reasonably well for a dense object falling over a short distance but may be unsuitable for predicting the motion of a feather. Understanding limitations helps scientists select appropriate models."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "Scientific knowledge develops through observation, measurement, modelling, prediction and testing. Explain how these processes are interconnected and contribute to the development of scientific understanding.",
    answer: "Scientific investigation often begins with observations that raise questions about natural phenomena. Scientists measure relevant quantities to collect numerical evidence and identify patterns. These patterns help them construct models that represent the system being studied. Models are then used to make predictions, which are tested through further observations and experiments. If the results disagree with predictions, scientists examine and revise their models. This continuous process improves scientific understanding."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A person claims that a particular natural phenomenon occurs because of an invisible force, but provides no observations or evidence to support the claim. Explain how a scientist would investigate whether this explanation is scientifically acceptable.",
    answer: "A scientist would first ask whether the proposed explanation can be tested through observations or experiments. They would identify measurable effects that should occur if the proposed force exists and design suitable investigations to examine those effects. The collected evidence would then be compared with the predictions. An explanation must have testable consequences and be supported by reliable evidence to be accepted scientifically."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "Explain why precise scientific language, symbols and standard units are essential for communicating scientific ideas across different countries and scientific disciplines.",
    answer: "Scientific language gives specific meanings to terms and reduces confusion. Standard symbols provide a consistent way to represent quantities and relationships, while SI units ensure that measurements are interpreted uniformly. Without these standards, scientists might misunderstand measurements or equations because of differences in terminology and local measurement systems. Consistent scientific communication allows researchers across countries and disciplines to compare results, reproduce experiments and build upon existing knowledge."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "A scientist develops a model that explains the behaviour of a natural system under normal conditions. Another scientist discovers that the model gives inaccurate predictions under extreme conditions. Explain why this discovery does not necessarily make the original model useless.",
    answer: "The original model may still be accurate and useful within the conditions for which it was developed. Its failure under extreme conditions reveals a limitation rather than proving that the entire model is incorrect. Scientists can define the range of conditions in which the model works reliably and develop a more detailed model for situations outside that range. Different models can therefore be useful for studying the same system under different conditions."
},
{
    chapter: 1,
    difficulty: "hard",
    length: "long",
    question: "Explain how the interconnected nature of different scientific disciplines helps scientists understand complex natural phenomena. Use climate change as an example.",
    answer: "Complex natural phenomena involve processes studied by multiple scientific disciplines. Climate change requires Physics to understand the transfer of heat and energy, Chemistry to study atmospheric gases and their reactions, Biology to examine effects on living organisms, and Earth science to investigate changes in the atmosphere, oceans and land. Mathematics helps scientists analyse measurements and construct predictive models. Combining these fields provides a more complete understanding than studying the phenomenon through a single discipline."
},

{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is a cell?",
    answer: "A cell is the basic structural and functional unit of life."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "Who first observed cells?",
    answer: "Robert Hooke observed cells in a thin slice of cork in 1665."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "Which instrument is used to observe most cells?",
    answer: "A microscope."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is the cell membrane?",
    answer: "The cell membrane is a thin, selectively permeable boundary surrounding the cell."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is cytoplasm?",
    answer: "Cytoplasm is the jelly-like material inside a cell in which cell organelles are present."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "Which organelle controls most activities of a eukaryotic cell?",
    answer: "The nucleus."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "Which organelle is known as the powerhouse of the cell?",
    answer: "Mitochondria."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is the main function of chloroplasts?",
    answer: "Chloroplasts carry out photosynthesis in plant cells."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is osmosis?",
    answer: "Osmosis is the movement of water through a selectively permeable membrane from a region of higher water concentration to lower water concentration."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "short",
    question: "What is a unicellular organism?",
    answer: "An organism made up of a single cell."
},

{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Why are cells called the basic structural and functional units of life?",
    answer: "All living organisms are made up of cells, making them the basic structural units. Cells also perform essential life processes, making them the functional units of life."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Why are most cells invisible to the naked eye?",
    answer: "Most cells are extremely small and cannot be resolved by the unaided human eye. Microscopes are used to observe their structures."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Why is the cell membrane called selectively permeable?",
    answer: "The cell membrane allows certain substances to pass through while restricting the movement of others. This helps maintain suitable conditions inside the cell."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between unicellular and multicellular organisms?",
    answer: "Unicellular organisms consist of a single cell that performs all necessary life processes. Multicellular organisms consist of many cells that often perform specialised functions."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "What is the function of the cell wall in plant cells?",
    answer: "The cell wall provides protection, support and shape to plant cells. It also helps prevent them from bursting when water enters."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Why are mitochondria important for cells?",
    answer: "Mitochondria release energy from food during cellular respiration. This energy is used to carry out various cellular activities."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "What is the role of vacuoles in plant cells?",
    answer: "Vacuoles store water and various substances. The large central vacuole in plant cells also helps maintain their internal pressure and shape."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between prokaryotic and eukaryotic cells.",
    answer: "Prokaryotic cells lack a well-defined nucleus and membrane-bound organelles. Eukaryotic cells possess a well-defined nucleus and membrane-bound organelles."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "Why are chloroplasts found in plant cells but generally absent in animal cells?",
    answer: "Chloroplasts contain chlorophyll and carry out photosynthesis. Plants make their own food through photosynthesis, whereas animals obtain food from other organisms."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "medium",
    question: "What happens to a plant cell when it is placed in a concentrated salt solution?",
    answer: "Water moves out of the cell through osmosis. The cell contents shrink away from the cell wall, a process called plasmolysis."
},

{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Describe the discovery of cells and explain how microscopes contributed to the development of cell biology.",
    answer: "In 1665, Robert Hooke observed a thin slice of cork under a microscope and noticed numerous small box-like compartments, which he called cells. Later, improvements in microscopes allowed scientists to observe living cells and their internal structures. These discoveries helped establish cell biology as an important branch of science."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Explain the basic structure of a typical eukaryotic cell and describe the functions of its major components.",
    answer: "A typical eukaryotic cell consists of a cell membrane, cytoplasm and nucleus. The cell membrane controls the movement of substances into and out of the cell. The cytoplasm contains various organelles that perform specialised functions. The nucleus contains genetic material and controls many cellular activities. Other organelles, such as mitochondria and the endoplasmic reticulum, perform important metabolic and transport functions."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between plant and animal cells based on their structures and explain the importance of their differences.",
    answer: "Plant cells generally possess a cell wall, chloroplasts and a large central vacuole, which are usually absent in animal cells. The cell wall provides rigidity and protection, chloroplasts enable photosynthesis, and the large vacuole helps maintain internal pressure. Animal cells generally have a more flexible outer boundary and smaller vacuoles. These structural differences are related to the different functions and lifestyles of plants and animals."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Explain the process of osmosis using the example of a potato placed in a concentrated salt solution.",
    answer: "When a potato piece is placed in a concentrated salt solution, the surrounding solution has a lower water concentration than the potato cells. Water moves out of the cells through their selectively permeable membranes by osmosis. As a result, the potato piece loses water and may become softer or shrink."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Explain why the cell membrane is essential for the survival of a cell.",
    answer: "The cell membrane separates the internal environment of a cell from its surroundings. It controls the entry of nutrients and water and the removal of waste products. Its selective permeability helps maintain suitable internal conditions. Without proper regulation of substances, the cell would be unable to perform its normal activities."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Describe the functions of the nucleus, mitochondria, ribosomes and endoplasmic reticulum.",
    answer: "The nucleus contains genetic material and regulates cellular activities. Mitochondria release energy through cellular respiration. Ribosomes are responsible for protein synthesis. The endoplasmic reticulum forms a network of membranes involved in the synthesis and transport of proteins and lipids."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Explain the difference between diffusion and osmosis with suitable examples.",
    answer: "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration. It does not necessarily require a membrane. For example, the smell of perfume spreads through a room by diffusion. Osmosis is the movement of water through a selectively permeable membrane from a region of higher water concentration to lower water concentration. For example, water enters plant root cells from the soil through osmosis."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "What are prokaryotic and eukaryotic cells? Explain their major differences with examples.",
    answer: "Prokaryotic cells are generally simpler cells that lack a well-defined nucleus and membrane-bound organelles. Their genetic material is present in a region called the nucleoid. Bacteria are examples of prokaryotic organisms. Eukaryotic cells possess a well-defined nucleus and membrane-bound organelles such as mitochondria and the endoplasmic reticulum. Plants, animals and fungi are examples of organisms made up of eukaryotic cells."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Explain why cells need different specialised organelles instead of performing all activities in one place.",
    answer: "Cells perform many different activities, including energy production, protein synthesis, transport and waste management. Specialised organelles allow these activities to occur efficiently and in an organised manner. For example, mitochondria release energy, ribosomes synthesise proteins and the Golgi apparatus modifies and packages substances. This division of labour helps cells function effectively."
},
{
    chapter: 2,
    difficulty: "easy",
    length: "long",
    question: "Describe how a cell maintains its internal environment despite changes in its surroundings.",
    answer: "The cell membrane regulates the movement of substances into and out of the cell. Water moves through osmosis, while other substances may move through different transport processes. Vacuoles also help store water and other materials. These mechanisms help maintain suitable internal conditions despite changes in the external environment."
},

{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the limit of resolution of the unaided human eye?",
    answer: "The unaided human eye can distinguish two points separated by approximately 0.1 mm at a viewing distance of 25 cm."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "How is the total magnification of a compound microscope calculated?",
    answer: "Total magnification = Eyepiece magnification × Objective magnification."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the fluid mosaic model of the cell membrane?",
    answer: "It describes the cell membrane as a fluid lipid bilayer containing proteins that can move within it."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the difference between hypotonic and hypertonic solutions?",
    answer: "A hypotonic solution has a lower solute concentration than the cell interior, while a hypertonic solution has a higher solute concentration."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the function of ribosomes?",
    answer: "Ribosomes are responsible for protein synthesis."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "Differentiate between rough and smooth endoplasmic reticulum.",
    answer: "Rough ER has ribosomes attached to its surface, while smooth ER lacks ribosomes."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the function of the Golgi apparatus?",
    answer: "It modifies, sorts and packages proteins and lipids for transport or use within and outside the cell."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is the main function of lysosomes?",
    answer: "Lysosomes contain digestive enzymes that break down waste materials and worn-out cell components."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "How many daughter cells are produced through mitosis and meiosis?",
    answer: "Mitosis produces two daughter cells, while meiosis produces four daughter cells."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "short",
    question: "What is contact inhibition?",
    answer: "Contact inhibition is the phenomenon in which normal animal cells stop dividing when they come into contact with neighbouring cells."
},

{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "A microscope has an eyepiece magnification of 10X and an objective magnification of 40X. Calculate its total magnification.",
    answer: "Total magnification = 10 × 40 = 400X."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Why can an electron microscope reveal details that cannot be observed using an ordinary light microscope?",
    answer: "An electron microscope uses electrons instead of visible light and has a much higher resolving power. This allows it to reveal much smaller structures and finer details."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Explain why a cell placed in a hypotonic solution may swell.",
    answer: "A hypotonic solution has a lower solute concentration than the cell interior. Water therefore enters the cell through osmosis, causing it to swell. A plant cell is protected from bursting by its rigid cell wall."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Why do plant cells generally not burst when placed in pure water?",
    answer: "Water enters plant cells through osmosis, increasing their internal pressure. The rigid cell wall resists further expansion and prevents the cells from bursting under normal conditions."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "How do the rough and smooth endoplasmic reticulum contribute to the functioning of a cell?",
    answer: "Rough ER contains ribosomes and is mainly involved in protein synthesis and transport. Smooth ER is involved in lipid synthesis and other functions such as detoxification."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Explain how the Golgi apparatus and lysosomes work together.",
    answer: "The Golgi apparatus modifies and packages various substances and helps form lysosomes. Lysosomes contain digestive enzymes that break down waste materials and unwanted cellular components."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Why are mitochondria particularly important in cells that require large amounts of energy?",
    answer: "Mitochondria carry out cellular respiration and produce ATP, which supplies usable energy for cellular activities. Cells with high energy requirements generally contain many mitochondria."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Differentiate between mitosis and meiosis based on their products and biological importance.",
    answer: "Mitosis produces two genetically identical daughter cells with the same chromosome number as the parent cell. It supports growth and tissue repair. Meiosis produces four cells with half the chromosome number and is important for sexual reproduction and genetic variation."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "Why is cell division necessary for multicellular organisms?",
    answer: "Cell division increases the number of cells during growth, replaces old or damaged cells and helps repair tissues. It also maintains the functioning of the organism by producing new cells."
},
{
    chapter: 2,
    difficulty: "medium",
    length: "medium",
    question: "State the three main principles of cell theory.",
    answer: "1. All living organisms are made up of one or more cells. 2. The cell is the basic structural and functional unit of life. 3. All cells arise from pre-existing cells."
},

{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why is the cell membrane called selectively permeable?",
    answer: "It allows certain substances to enter or leave the cell while restricting others."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why can a cell wall be freely permeable while the cell membrane is selectively permeable?",
    answer: "The cell wall allows many substances to pass through, whereas the cell membrane controls the movement of substances."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "What happens to an animal cell placed in a strongly hypotonic solution?",
    answer: "Water enters the cell by osmosis, causing it to swell and possibly burst."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why do cells need to maintain a balance between cell division and cell death?",
    answer: "This balance helps maintain normal growth, tissue repair, and proper functioning of the organism."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why are chromosomes important during cell division?",
    answer: "They carry genetic information that must be distributed to the new cells."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "What is the main difference between the genetic material of prokaryotic and eukaryotic cells?",
    answer: "Prokaryotic cells lack a membrane-bound nucleus, while eukaryotic cells contain their genetic material inside a nucleus."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why are chloroplasts considered specialised organelles?",
    answer: "They contain chlorophyll and carry out photosynthesis."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "What does the term 'resolution' mean in microscopy?",
    answer: "It is the ability of a microscope to distinguish two very close points as separate."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "Why are ribosomes found in both prokaryotic and eukaryotic cells?",
    answer: "Both types of cells need ribosomes to synthesise proteins."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "short",
    question: "What does the principle 'all cells arise from pre-existing cells' mean?",
    answer: "New cells are formed through the division of cells that already exist."
},

{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "A microscope has an eyepiece of 15X and an objective lens of 40X. Calculate its total magnification.",
    answer: "Total magnification = Eyepiece magnification × Objective magnification = 15 × 40 = 600X."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "A student observes two separate points as one blurred spot under a microscope. Which property of the microscope needs improvement?",
    answer: "Its resolving power needs improvement because it cannot distinguish the two closely placed points separately."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "Why does the cell membrane need to be flexible rather than completely rigid?",
    answer: "Its flexibility allows the cell to change shape, exchange materials, and carry out processes such as cell division and movement."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "A plant cell is placed in a concentrated sugar solution. Explain why its contents may shrink away from the cell wall.",
    answer: "Water moves out of the cell through osmosis because the surrounding solution is more concentrated. The cell contents shrink, producing plasmolysis."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "How can the absence of mitochondria affect a cell that requires a large amount of energy?",
    answer: "The cell would have difficulty meeting its energy requirements because mitochondria are important sites of cellular respiration and ATP production."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "Why are onion root tips commonly used to observe cell division?",
    answer: "Root tips contain actively dividing cells, making different stages of cell division easier to observe under a microscope."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "A cell has a nucleus, mitochondria, and membrane-bound organelles. Can it be classified as prokaryotic? Explain.",
    answer: "No. The presence of a membrane-bound nucleus and other membrane-bound organelles identifies it as a eukaryotic cell."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "Why must DNA be distributed properly during mitosis?",
    answer: "Proper distribution ensures that each daughter cell receives the necessary genetic information to function normally."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "How does meiosis help maintain a stable chromosome number across generations in sexually reproducing organisms?",
    answer: "Meiosis reduces the chromosome number by half in reproductive cells. Fertilisation then restores the original chromosome number."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "medium",
    question: "Why can uncontrolled cell division become harmful to a multicellular organism?",
    answer: "It can lead to abnormal cell growth and the formation of masses of cells that interfere with normal tissue functioning."
},

{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A student places equal-sized plant and animal cells in a hypotonic solution. Both absorb water, but the plant cell does not burst as easily as the animal cell. Explain why.",
    answer: "Water enters both cells through osmosis. However, the plant cell has a rigid cell wall outside its cell membrane. As water enters, the cell becomes firm and the cell wall resists excessive expansion. The animal cell lacks a cell wall, so it may swell considerably and burst."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A microscope has an eyepiece magnification of 10X and an objective magnification of 20X. A cell appears 8 mm long in the image. Calculate its actual length and explain your steps.",
    answer: "Total magnification = 10 × 20 = 200X. Actual length = Image length ÷ Magnification = 8 mm ÷ 200 = 0.04 mm. Therefore, the actual cell length is 0.04 mm or 40 micrometres."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "Explain how the structure of the endoplasmic reticulum, ribosomes, and Golgi apparatus allows them to work together in producing and transporting proteins.",
    answer: "Ribosomes attached to the rough endoplasmic reticulum synthesise proteins. The rough ER helps transport these proteins within the cell. They are then sent to the Golgi apparatus, where they are modified, sorted, and packaged into vesicles for transport to their destinations."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A scientist observes a cell with a cell wall, chloroplasts, a large central vacuole, and a nucleus. Explain how these observations help identify the cell and describe the functions of these structures.",
    answer: "These features indicate that the cell is a plant cell. The cell wall provides support and protection, chloroplasts carry out photosynthesis, the large central vacuole stores cell sap and helps maintain firmness, and the nucleus controls cell activities and contains genetic material."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "Compare mitosis and meiosis in terms of their purpose, number of divisions, and the chromosome number of the resulting cells.",
    answer: "Mitosis is mainly involved in growth, repair, and replacement of cells. It involves one division and usually produces two daughter cells with the same chromosome number as the parent cell. Meiosis produces reproductive cells, involves two successive divisions, and produces four cells with half the chromosome number of the parent cell."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A multicellular organism grows larger as it develops. Explain how cell division, cell growth, and cell death work together during this process.",
    answer: "Cell division produces new cells, increasing their number. These cells grow and may become specialised for different functions. Some cells also die as part of normal development and maintenance. The coordination of these processes helps the organism grow and maintain healthy tissues."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A bacterial cell and a plant cell both have cell walls. Explain why this similarity does not mean that their cell organisation is the same.",
    answer: "Although both have cell walls, their internal organisation differs. Bacterial cells are prokaryotic and lack a membrane-bound nucleus and other membrane-bound organelles. Plant cells are eukaryotic and contain a nucleus, mitochondria, and other membrane-bound organelles. Their cell walls also differ in composition."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "Explain the fluid mosaic model of the cell membrane and how it helps the cell regulate the movement of substances.",
    answer: "The fluid mosaic model describes the cell membrane as a flexible phospholipid bilayer containing proteins. The molecules can move within the membrane, making it fluid. Membrane proteins perform different functions, including transport. Together, these components help the selectively permeable membrane regulate the movement of substances into and out of the cell."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "A parent cell has 12 chromosomes. How many chromosomes would each daughter cell have after mitosis? How many would each resulting cell have after meiosis? Explain the difference.",
    answer: "After mitosis, each of the two daughter cells would have 12 chromosomes, the same as the parent cell. After meiosis, each of the four resulting cells would have 6 chromosomes, half the parent cell's number. This reduction is important for maintaining the chromosome number across generations."
},
{
    chapter: 2,
    difficulty: "hard",
    length: "long",
    question: "Explain how contact inhibition normally helps regulate cell division and why its loss can be associated with abnormal cell growth.",
    answer: "Contact inhibition is a process in which normal cells stop dividing when they come into contact with neighbouring cells. It helps regulate cell growth and maintain organised tissues. If cells lose this control, they may continue dividing when they should stop, potentially leading to abnormal cell growth."
},

{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What is a tissue?",
    answer: "A tissue is a group of similar cells that work together to perform a specific function."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What is the correct order of organisation in a multicellular organism?",
    answer: "Cell → Tissue → Organ → Organ system → Organism."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What are meristematic tissues?",
    answer: "They are plant tissues made of actively dividing cells responsible for growth."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "Which meristem helps a plant grow in length?",
    answer: "Apical meristem."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "Which meristem helps a plant grow in thickness?",
    answer: "Lateral meristem."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What is the main function of xylem?",
    answer: "It transports water and minerals from the roots to other parts of the plant."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What is the main function of phloem?",
    answer: "It transports food prepared by the plant to different parts."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "Name the four main types of animal tissues.",
    answer: "Epithelial, connective, muscular, and nervous tissues."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "Which tissue covers and protects body surfaces?",
    answer: "Epithelial tissue."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "short",
    question: "What connects muscles to bones?",
    answer: "Tendons."
},

{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "Why do multicellular organisms need different types of tissues?",
    answer: "Different tissues perform specialised functions. This division of labour makes the organism more efficient and allows it to carry out complex life processes."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between apical and lateral meristems.",
    answer: "Apical meristems are found at the tips of roots and shoots and increase the length of a plant. Lateral meristems increase the thickness or girth of a plant."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What is the function of intercalary meristem?",
    answer: "Intercalary meristem helps plants grow in length from regions near the nodes or the bases of leaves. It also helps certain plants regrow after being cut."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What are permanent tissues in plants?",
    answer: "Permanent tissues are formed from meristematic cells that have stopped dividing and become specialised to perform particular functions."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between parenchyma and sclerenchyma.",
    answer: "Parenchyma consists of living cells with thin walls and commonly stores food. Sclerenchyma consists of dead cells with thick, strengthened walls and provides mechanical support."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What is the role of epithelial tissue in the human body?",
    answer: "Epithelial tissue covers body surfaces, lines internal organs and cavities, and performs functions such as protection, absorption, and secretion."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What is connective tissue? Give two examples.",
    answer: "Connective tissue connects, supports, or binds different body parts. Blood and bone are examples."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between tendons and ligaments.",
    answer: "Tendons connect muscles to bones, whereas ligaments connect one bone to another bone."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What are the three types of muscle tissues?",
    answer: "Skeletal muscles, smooth muscles, and cardiac muscles."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "medium",
    question: "What is the function of nervous tissue?",
    answer: "Nervous tissue receives information and transmits nerve impulses, helping the body sense, communicate, and respond to changes."
},

{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Explain the importance of tissues in multicellular organisms.",
    answer: "In multicellular organisms, different groups of cells perform specialised functions. Similar cells work together to form tissues, which combine to form organs. Different organs work together in organ systems. This division of labour increases efficiency and allows complex life processes to take place."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Describe the three types of meristematic tissues and their functions.",
    answer: "1. Apical meristem: Found at root and shoot tips; increases the length of the plant. 2. Lateral meristem: Found along the sides of stems and roots; increases the thickness or girth of the plant. 3. Intercalary meristem: Found near nodes or at the bases of leaves; helps in lengthwise growth and regrowth after cutting."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Describe the three simple permanent tissues found in plants.",
    answer: "1. Parenchyma: Made of living cells with thin walls; mainly stores food and may perform photosynthesis when chlorophyll is present. 2. Collenchyma: Made of living cells with unevenly thickened walls; provides flexible support. 3. Sclerenchyma: Made of dead cells with thick, strengthened walls; provides strength and rigidity."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Explain the functions of xylem and phloem in plants.",
    answer: "Xylem transports water and dissolved minerals from the roots to other parts of the plant. It also provides mechanical support. Phloem transports food prepared in the leaves to different parts of the plant where it is needed or stored."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "What is epithelial tissue? Describe its major functions.",
    answer: "Epithelial tissue forms the protective covering of the body and lines internal organs and cavities. Its functions include protection from injury and infection, absorption of substances, secretion of useful materials, and exchange of substances in certain organs."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Describe the three types of muscle tissues and their functions.",
    answer: "1. Skeletal muscles: Usually attached to bones and help in voluntary movements. 2. Smooth muscles: Found in internal organs such as the intestine and perform involuntary movements. 3. Cardiac muscles: Found in the heart and contract rhythmically to pump blood."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Explain the structure and function of a neuron.",
    answer: "A neuron is the structural and functional unit of nervous tissue. It generally consists of a cell body containing the nucleus, dendrites that receive signals, and a long axon that carries nerve impulses away from the cell body. Neurons help the body receive information and coordinate responses."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "What is the musculoskeletal system? Describe its main functions.",
    answer: "The musculoskeletal system consists mainly of bones, muscles, joints, and associated connective tissues. It provides support and shape to the body, protects internal organs, helps maintain posture, and enables movement."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Describe the four main types of joints found in the human body.",
    answer: "1. Ball and socket joint: Allows movement in many directions, as in the shoulder. 2. Hinge joint: Allows movement mainly in one plane, as in the elbow. 3. Pivot joint: Allows rotation around an axis, as in the joint between the first two neck vertebrae. 4. Fixed joint: Does not allow movement, as in the joints between skull bones."
},
{
    chapter: 3,
    difficulty: "easy",
    length: "long",
    question: "Describe the main parts of the human skeletal system and their functions.",
    answer: "The human skeleton includes the skull, vertebral column, rib cage, and bones of the limbs and their supporting regions. The skull protects the brain, the vertebral column supports the body and protects the spinal cord, and the rib cage protects the heart and lungs. The limb bones help in movement and support."
},

{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Why are meristematic cells usually small and have dense cytoplasm?",
    answer: "They are actively dividing cells, so they need dense cytoplasm to support their rapid metabolic activities."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Which plant tissue provides flexibility to young stems and leaf stalks?",
    answer: "Collenchyma."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Why is sclerenchyma generally made up of dead cells?",
    answer: "Its cells develop thick, strengthened walls that provide mechanical support, and they lose their living contents at maturity."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Which complex tissue transports both water and minerals?",
    answer: "Xylem."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "What is the main function of stomata?",
    answer: "They allow gas exchange and help regulate water loss through transpiration."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Which epithelial tissue is specialised for absorption in the intestine?",
    answer: "Columnar epithelium."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Which connective tissue stores fat?",
    answer: "Adipose tissue."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Why is blood classified as connective tissue?",
    answer: "It transports substances between different parts of the body and connects body systems through circulation."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "Which type of muscle tissue is involuntary and found in the heart?",
    answer: "Cardiac muscle tissue."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "short",
    question: "What is the role of synapses in nervous tissue?",
    answer: "Synapses allow signals to pass from one neuron to another or to another type of cell."
},

{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Why do meristematic cells generally lack large vacuoles?",
    answer: "Meristematic cells are actively dividing and have dense cytoplasm. Large vacuoles would occupy space needed for these activities."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "How are the structures of parenchyma and collenchyma suited to their functions?",
    answer: "Parenchyma has thin-walled living cells with spaces between them, making it suitable for storage and other functions. Collenchyma has living cells with unevenly thickened corners, providing flexible support."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Why is xylem called a complex permanent tissue?",
    answer: "Xylem consists of different types of cells, such as vessels, tracheids, xylem parenchyma, and xylem fibres, which work together in transport and support."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "How does phloem differ from xylem in the direction of transport?",
    answer: "Xylem mainly transports water and minerals from roots towards the upper parts of the plant. Phloem transports food from its source to areas where it is needed or stored, and this movement can occur in different directions."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Why are the cells of squamous epithelium thin and flat?",
    answer: "Their thin shape allows substances to pass across the tissue easily, making them suitable for diffusion and exchange."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "How does ciliated epithelium help the respiratory system?",
    answer: "Its hair-like cilia move mucus containing dust and trapped particles towards the throat, helping clear the respiratory passages."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Differentiate between cartilage and bone as connective tissues.",
    answer: "Bone is hard and rigid because of its mineral-rich matrix, while cartilage is softer and more flexible. Both provide support, but cartilage also helps reduce friction at joints."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Why are cardiac muscles able to work continuously without getting tired easily?",
    answer: "Cardiac muscle cells are specialised for rhythmic, continuous contractions and have a rich supply of mitochondria to meet their energy requirements."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "How do antagonistic muscle pairs help move a limb?",
    answer: "One muscle contracts while the opposing muscle relaxes. To move the limb in the opposite direction, their roles are reversed."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "medium",
    question: "Why are joints important even though bones provide support to the body?",
    answer: "Joints connect bones and allow different degrees of movement. Without movable joints, many everyday body movements would not be possible."
},

{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "A gardener cuts the tip of a growing plant's shoot. Explain how this may affect its growth and identify the tissue responsible.",
    answer: "The shoot tip contains the apical meristem, which is responsible for increasing the plant's length. Removing it reduces growth from that particular tip. It may also encourage the growth of side branches because the influence of the shoot tip on lateral bud growth is reduced."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "A plant stem bends in strong wind but does not break easily. Which tissue helps it do this, and how?",
    answer: "Collenchyma helps young plant stems bend without breaking easily. Its living cells have unevenly thickened cell walls, providing both mechanical strength and flexibility."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Explain why xylem and phloem must work together to keep a plant alive.",
    answer: "Xylem transports water and minerals from the roots to different plant parts. These materials are required for processes such as photosynthesis. Phloem then transports the food produced during photosynthesis to growing and storage regions. Together, they distribute essential materials throughout the plant."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Compare squamous, cuboidal, and columnar epithelial tissues based on their structures and functions.",
    answer: "Squamous epithelium consists of thin, flat cells and is suitable for diffusion and exchange. Cuboidal epithelium consists of cube-shaped cells and commonly performs secretion and absorption. Columnar epithelium consists of tall, pillar-like cells and is involved in absorption and secretion, especially in the digestive tract."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Explain how different connective tissues contribute to support, protection, and transport in the human body.",
    answer: "Bone provides rigid support and protects organs. Cartilage provides flexible support and reduces friction at joints. Ligaments connect bones, while tendons connect muscles to bones. Adipose tissue stores fat and provides insulation. Blood transports gases, nutrients, and waste materials throughout the body."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Compare skeletal, smooth, and cardiac muscles in terms of location, control, and structure.",
    answer: "Skeletal muscles are generally attached to bones, are voluntary, and have long, striated fibres. Smooth muscles are found in internal organs, are involuntary, and have spindle-shaped cells without visible striations. Cardiac muscles are found in the heart, are involuntary, and have branched, striated cells that contract rhythmically."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Describe how a nerve impulse travels through a neuron and reaches another cell.",
    answer: "Dendrites receive signals and carry them towards the cell body. The impulse then travels along the axon towards its terminal endings. At the synapse, chemical messengers help transmit the signal to the next neuron or target cell."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Explain the differences between fixed, hinge, pivot, and ball-and-socket joints, giving one example of each.",
    answer: "Fixed joints allow little or no movement and are found between skull bones. Hinge joints allow movement mainly in one direction, as in the elbow. Pivot joints allow rotation around an axis, as in the joint between the first two neck vertebrae. Ball-and-socket joints allow movement in several directions, as in the shoulder and hip."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "How do the skull, vertebral column, and rib cage protect important organs?",
    answer: "The skull surrounds and protects the brain. The vertebral column surrounds and protects the spinal cord while supporting the body. The rib cage protects the heart and lungs and also helps in breathing movements."
},
{
    chapter: 3,
    difficulty: "medium",
    length: "long",
    question: "Explain how the skeleton and muscles work together to produce movement at a joint.",
    answer: "Bones form the framework of the body and meet at joints. Muscles are attached to bones by tendons. When a muscle contracts, it pulls on the attached bone and produces movement at the joint. Since muscles can pull but cannot push, they often work in opposing pairs."
},

{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why are xylem vessels generally hollow at maturity?",
    answer: "Their hollow structure allows water and dissolved minerals to flow through them efficiently."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why is phloem transport described as bidirectional?",
    answer: "Food can move from its source to different regions of the plant, which may be above or below that source."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why does cartilage reduce friction between bones at joints?",
    answer: "Its smooth and flexible surface covers the ends of bones, allowing them to move against each other more easily."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why are neurons usually long and branched?",
    answer: "Their long axons transmit impulses over distances, while their branches help receive and connect signals."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "What would happen to body movement if tendons could not connect muscles to bones?",
    answer: "Muscle contractions would not be effectively transferred to bones, making movement difficult."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why are cardiac muscle cells branched and interconnected?",
    answer: "Their interconnected structure helps the heart muscle contract in a coordinated manner."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why does the vertebral column contain joints between many of its vertebrae?",
    answer: "These joints allow limited flexibility while maintaining support and protecting the spinal cord."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Which tissue would be most affected if a plant could no longer produce new cells at its root tips?",
    answer: "The apical meristem, because it is responsible for cell division and root growth in length."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why does blood have a fluid matrix while bone has a hard matrix?",
    answer: "Blood needs a fluid matrix to transport substances, whereas bone needs a hard matrix to provide strength and support."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "short",
    question: "Why can smooth muscles function without conscious control?",
    answer: "They are involuntary muscles controlled automatically by the nervous system."
},

{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "A plant has damaged phloem but its xylem is functioning normally. Predict the effect on the plant.",
    answer: "Water and minerals may still be transported through the xylem, but food distribution will be affected. Growing and storage regions may not receive enough nutrients, eventually affecting plant growth and survival."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "A plant stem becomes thicker as it grows older. Which tissue is responsible, and how does it produce this change?",
    answer: "Lateral meristem is responsible. Its cells divide and produce additional tissues, increasing the thickness or girth of the stem."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "Why would replacing collenchyma with sclerenchyma in a young, flexible stem affect its movement?",
    answer: "Collenchyma provides flexible support, whereas sclerenchyma provides greater rigidity. Replacing it with sclerenchyma could make the young stem less flexible and more likely to resist bending."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "The lining of the intestine has epithelial cells with tiny projections called microvilli. How do these structures improve absorption?",
    answer: "Microvilli increase the surface area of the cells, allowing more nutrients to be absorbed efficiently from the intestine."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "Why can damage to cartilage at a joint make movement painful?",
    answer: "Cartilage provides a smooth protective covering over the ends of bones. When damaged, friction between the bones may increase, causing discomfort and restricting movement."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "A person can move their arm upwards but struggles to bring it back down. How might the action of antagonistic muscles explain normal arm movement?",
    answer: "Antagonistic muscles work in pairs. During one movement, one muscle contracts while the other relaxes. For the opposite movement, their roles are reversed, allowing controlled movement in both directions."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "Why is the shoulder joint more flexible than the elbow joint?",
    answer: "The shoulder is a ball-and-socket joint that permits movement in several directions. The elbow is a hinge joint that mainly allows bending and straightening in one plane."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "A person suffers damage to the myelin sheath surrounding certain nerve fibres. How could this affect nerve impulse transmission?",
    answer: "The myelin sheath normally insulates nerve fibres and helps impulses travel faster. Damage to it can slow down or disrupt the transmission of nerve impulses."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "Why are bones considered living connective tissues even though their matrix is hard?",
    answer: "Bones contain living cells embedded in a hard, mineral-rich matrix. These cells help maintain, repair, and remodel bone tissue."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "medium",
    question: "If the intercostal muscles between the ribs stopped functioning, which important body process would be affected and why?",
    answer: "Breathing would be affected because the intercostal muscles help move the rib cage during inhalation and exhalation."
},

{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "A plant is exposed to strong wind for several days. Explain how different permanent tissues help its stem remain supported while still allowing some flexibility.",
    answer: "Collenchyma provides flexible support to young stems because its living cells have unevenly thickened walls. Sclerenchyma provides additional strength and rigidity through its thick, strengthened cell walls. Parenchyma also contributes to the internal structure and storage of materials. Together, these tissues help the plant withstand mechanical stress."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "A scientist observes a plant tissue containing sieve tubes and companion cells. Identify the tissue and explain how its structure supports its function.",
    answer: "The tissue is phloem. Sieve tubes are elongated living cells arranged end to end, forming pathways for food transport. Their end walls contain sieve plates that allow substances to pass between cells. Companion cells are closely associated with sieve tubes and help maintain their functioning. Together, these structures transport food throughout the plant."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "Explain why different regions of the human digestive system contain different types of epithelial tissue.",
    answer: "Different regions perform different functions, so their epithelial tissues are specialised accordingly. The mouth and oesophagus have protective stratified squamous epithelium to resist friction. The stomach and intestine contain columnar epithelium suited for secretion and absorption. These differences help each region perform its particular role efficiently."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "A person experiences difficulty coordinating movements after damage to nervous tissue. Explain how neurons normally help coordinate body activities.",
    answer: "Neurons receive information through their dendrites and transmit electrical impulses along their axons. At synapses, signals are passed to other neurons or target cells. This communication allows the nervous system to process information and coordinate the activities of muscles and organs. Damage to nervous tissue can therefore interfere with coordination."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "Compare the structure and functions of tendons, ligaments, cartilage, and bone. Explain how they work together in the musculoskeletal system.",
    answer: "Tendons are strong connective tissues that attach muscles to bones and transfer the force of muscle contraction. Ligaments connect bones to other bones and stabilise joints. Cartilage provides a smooth, flexible covering at many joints and reduces friction. Bone forms the rigid framework of the body, supports it, and protects organs. Together, these structures provide stability and enable movement."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "Explain how the structure of the rib cage and the action of respiratory muscles help in breathing.",
    answer: "The rib cage protects the heart and lungs and can move during breathing. During inhalation, the diaphragm contracts and flattens, while the external intercostal muscles lift the ribs. This increases the volume of the chest cavity and helps air enter the lungs. During normal exhalation, these muscles relax, reducing chest cavity volume and helping air move out."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "A person has difficulty rotating their head after an injury near the upper part of the neck. Which joint may be affected? Explain its normal function.",
    answer: "The pivot joint between the first cervical vertebra (atlas) and the second cervical vertebra (axis) may be affected. It allows the head to rotate from side to side around an axis. Damage to this joint can restrict normal rotational movement."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "Explain why the structure of cardiac muscle tissue is particularly suitable for pumping blood continuously throughout life.",
    answer: "Cardiac muscle consists of branched, striated cells connected to neighbouring cells. These connections help the muscle contract in a coordinated manner. Cardiac muscle contracts rhythmically and involuntarily, allowing the heart to pump blood continuously. Its rich supply of mitochondria supports its high energy requirements."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "A plant's root system continues growing even after its older regions stop producing new cells. Explain how different regions of the root contribute to this growth.",
    answer: "The apical meristem near the root tip continuously divides to produce new cells. These newly formed cells increase in number and then grow and differentiate into specialised tissues. Older regions contain mature tissues that perform functions such as absorption, storage, and transport. Thus, active growth near the tip allows the root to extend into the soil."
},
{
    chapter: 3,
    difficulty: "hard",
    length: "long",
    question: "Explain how the different components of the human skeletal system provide protection, support, and movement.",
    answer: "The skull protects the brain, while the vertebral column supports the body and protects the spinal cord. The rib cage protects the heart and lungs. Limb bones provide support and act as levers for movement. Joints connect bones and allow movement, while muscles attached through tendons pull on bones to produce motion. Ligaments stabilise joints, and cartilage reduces friction between bones."
},

{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is motion?",
    answer: "An object is said to be in motion if its position changes with time relative to a reference point.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is a reference point?",
    answer: "A reference point is a fixed point used to describe the position or motion of an object.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "Define distance.",
    answer: "Distance is the total length of the actual path travelled by an object.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "Define displacement.",
    answer: "Displacement is the shortest straight-line change in position from the initial point to the final point, along with direction.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is speed?",
    answer: "Speed is the distance travelled per unit time.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is velocity?",
    answer: "Velocity is the rate of change of displacement with time.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is acceleration?",
    answer: "Acceleration is the rate of change of velocity with time.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of speed?",
    answer: "Metre per second (m/s).",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of acceleration?",
    answer: "Metre per second squared (m/s²).",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "short",
    question: "What is uniform motion?",
    answer: "Motion in which an object covers equal distances in equal intervals of time.",
},

{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between distance and displacement.",
    answer: "Distance is the total path travelled and is a scalar quantity. Displacement is the shortest straight-line change from the initial to the final position and is a vector quantity.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between speed and velocity.",
    answer: "Speed is the distance travelled per unit time and has only magnitude. Velocity is the displacement per unit time and has both magnitude and direction.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What is uniform speed? Give an example.",
    answer: "An object has uniform speed when it covers equal distances in equal time intervals. For example, a car travelling 10 metres every second has uniform speed.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What is non-uniform motion?",
    answer: "Non-uniform motion occurs when an object covers unequal distances in equal time intervals or its direction of motion changes.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "Why is a reference point necessary to describe motion?",
    answer: "Motion is described by observing changes in position relative to something. A reference point provides the basis for identifying whether an object has changed its position.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "Can an object have zero displacement but non-zero distance? Explain.",
    answer: "Yes. If an object completes a round trip and returns to its starting point, its displacement is zero, but the distance travelled is not zero.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What is average speed?",
    answer: "Average speed is the total distance travelled divided by the total time taken.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What is average velocity?",
    answer: "Average velocity is the total displacement divided by the total time taken.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What does positive acceleration mean?",
    answer: "Positive acceleration means that acceleration is directed along the chosen positive direction. It does not necessarily mean that the object is speeding up.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "medium",
    question: "What is uniform circular motion?",
    answer: "It is the motion of an object along a circular path at constant speed.",
},

{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain the difference between rest and motion with the help of a reference point.",
    answer: "An object is at rest if its position does not change with time relative to a chosen reference point. It is in motion if its position changes relative to that point. For example, a passenger sitting inside a moving bus is at rest relative to the bus but in motion relative to a person standing on the roadside. Therefore, rest and motion depend on the reference point.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain distance and displacement using an example of a person walking around a rectangular park.",
    answer: "Distance is the total length of the path travelled, whereas displacement is the shortest straight-line change between the starting and ending positions. If a person walks around a rectangular park and returns to the starting point, the distance equals the perimeter of the park. However, the displacement is zero because the initial and final positions are the same.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain speed and velocity and write their mathematical expressions.",
    answer: "Speed tells us how much distance an object covers per unit time. Speed = Distance / Time. Velocity tells us the rate of change of displacement and includes direction. Average velocity = Displacement / Time taken. Speed is a scalar quantity, while velocity is a vector quantity.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "A cyclist covers 120 metres in 20 seconds. Calculate the cyclist's average speed.",
    answer: "Given: Distance = 120 m and Time = 20 s. Average speed = Total distance / Total time = 120 / 20 = 6 m/s. Therefore, the cyclist's average speed is 6 m/s.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain acceleration and describe how it is related to changes in velocity.",
    answer: "Acceleration is the rate at which velocity changes with time. It can occur when an object changes its speed, its direction, or both. Average acceleration = Change in velocity / Time taken. Its SI unit is metre per second squared (m/s²).",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between uniform and non-uniform motion with suitable examples.",
    answer: "In uniform motion, an object covers equal distances in equal intervals of time. For example, a vehicle travelling at a constant speed along a straight road. In non-uniform motion, an object covers unequal distances in equal intervals of time or changes its direction. A car moving through busy traffic is an example.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "What are scalar and vector quantities? Give examples related to motion.",
    answer: "Scalar quantities have magnitude only, while vector quantities have both magnitude and direction. Distance, speed, and time are scalar quantities. Displacement, velocity, and acceleration are vector quantities. Direction is important when describing vector quantities.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain how an object's average speed can be different from its average velocity.",
    answer: "Average speed is calculated using total distance travelled, while average velocity is calculated using total displacement. Since distance and displacement can have different values, average speed and the magnitude of average velocity can also differ. For a complete round trip, average speed may be non-zero while average velocity is zero.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Describe the motion of an object moving in a circular path at constant speed. Why is it still considered accelerated motion?",
    answer: "In uniform circular motion, an object moves along a circular path while maintaining constant speed. However, its direction of motion changes continuously. Since velocity depends on both speed and direction, its velocity keeps changing. Therefore, the object is accelerated even though its speed remains constant.",
},
{
    chapter: 4,
    difficulty: "easy",
    length: "long",
    question: "Explain the importance of graphs in describing the motion of an object.",
    answer: "Graphs provide a visual representation of how an object's motion changes with time. A position–time graph shows how position changes with time, while a velocity–time graph shows how velocity changes with time. The slope of a position–time graph gives velocity, and the slope of a velocity–time graph gives acceleration. These graphs make it easier to understand and compare different types of motion.",
},

{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What does the slope of a position-time graph represent?",
    answer: "The slope represents the velocity of the object.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What does the slope of a velocity-time graph represent?",
    answer: "The slope represents the acceleration of the object.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What does the area under a velocity-time graph represent?",
    answer: "It represents the displacement of the object during that time interval.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What does a horizontal line on a position-time graph indicate?",
    answer: "It indicates that the object is at rest because its position remains constant.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What is retardation?",
    answer: "Retardation is acceleration opposite to the direction of velocity, causing the speed of an object to decrease.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What is the value of acceleration when an object moves with constant velocity?",
    answer: "Zero, because its velocity does not change with time.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What is the displacement of an object if its initial and final positions are the same?",
    answer: "Zero.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "Which equation relates final velocity, initial velocity, acceleration, and time?",
    answer: "v = u + at.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "What is the SI unit of velocity?",
    answer: "Metre per second (m/s).",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "short",
    question: "Why does an object moving in uniform circular motion have acceleration?",
    answer: "Its direction of velocity continuously changes, even though its speed remains constant.",
},

{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A car travels 120 km in 2 hours and then another 60 km in 1 hour. Calculate its average speed for the entire journey.",
    answer: "Total distance = 120 + 60 = 180 km. Total time = 2 + 1 = 3 hours. Average speed = 180 / 3 = 60 km/h.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A person walks 30 m east and then 10 m west. Calculate the total distance and displacement.",
    answer: "Total distance = 30 + 10 = 40 m. Taking east as positive, displacement = 30 - 10 = 20 m east.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A vehicle increases its velocity from 5 m/s to 25 m/s in 4 seconds. Calculate its average acceleration.",
    answer: "Acceleration = (Final velocity - Initial velocity) / Time = (25 - 5) / 4 = 5 m/s².",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "Convert a speed of 72 km/h into metres per second.",
    answer: "Speed = 72 × 5/18 = 20 m/s.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A velocity-time graph is a straight line parallel to the time axis. What does this tell us about the object's motion?",
    answer: "The object is moving with constant velocity. Its acceleration is zero because the velocity does not change with time.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "Why can the slope of a position-time graph be negative?",
    answer: "A negative slope indicates that the object's position is decreasing with time in the chosen positive direction. Therefore, its velocity is negative.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "An object starts from rest and accelerates uniformly at 2 m/s² for 5 seconds. Find its final velocity.",
    answer: "Given u = 0 m/s, a = 2 m/s², and t = 5 s. Using v = u + at, v = 0 + (2 × 5) = 10 m/s.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A car moving at 20 m/s comes to rest in 5 seconds. Calculate its acceleration.",
    answer: "Given u = 20 m/s, v = 0 m/s, and t = 5 s. Acceleration = (v - u) / t = (0 - 20) / 5 = -4 m/s².",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "An object completes one full revolution along a circular track of radius 7 m. Find its displacement and the distance travelled.",
    answer: "Distance = Circumference = 2πr = 2 × 22/7 × 7 = 44 m. Displacement = 0 m because the object returns to its starting point.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "medium",
    question: "A body moves with constant acceleration. Why is its velocity-time graph a straight line?",
    answer: "Constant acceleration means velocity changes by equal amounts in equal time intervals. Therefore, velocity changes uniformly with time, producing a straight-line graph.",
},

{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A person walks 40 m east, then 30 m west, and finally 20 m east. Calculate the total distance and displacement, taking east as the positive direction.",
    answer: "Total distance = 40 + 30 + 20 = 90 m. Displacement = 40 - 30 + 20 = 30 m. Therefore, the total distance is 90 m and the displacement is 30 m east.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A car starts from rest and accelerates uniformly at 3 m/s² for 6 seconds. Calculate its final velocity and displacement during this time.",
    answer: "Given u = 0 m/s, a = 3 m/s², and t = 6 s. Final velocity: v = u + at = 0 + (3 × 6) = 18 m/s. Displacement: s = ut + ½at² = (0 × 6) + ½ × 3 × 6² = 54 m. Therefore, final velocity is 18 m/s and displacement is 54 m.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A train moving at 25 m/s slows down uniformly to 5 m/s in 10 seconds. Calculate its acceleration and displacement during this interval.",
    answer: "Given u = 25 m/s, v = 5 m/s, and t = 10 s. Acceleration: a = (v - u) / t = (5 - 25) / 10 = -2 m/s². Displacement: s = ((u + v) / 2) × t = ((25 + 5) / 2) × 10 = 150 m. Therefore, acceleration is -2 m/s² and displacement is 150 m.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "Explain how the slope and area of a velocity-time graph help us understand an object's motion.",
    answer: "The slope of a velocity-time graph represents acceleration. A positive slope indicates positive acceleration, while a negative slope indicates negative acceleration. A horizontal line indicates constant velocity. The area between the graph and the time axis represents displacement. Areas below the time axis represent displacement in the negative direction.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "An object moves with an initial velocity of 10 m/s and accelerates uniformly at 2 m/s². Calculate its displacement after 5 seconds using the second equation of motion.",
    answer: "Given u = 10 m/s, a = 2 m/s², and t = 5 s. Using s = ut + ½at², s = (10 × 5) + ½ × 2 × 5² = 50 + 25 = 75 m. Therefore, the displacement is 75 m.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A cyclist moves along a straight road at 8 m/s for 10 seconds. It then accelerates uniformly at 2 m/s² for another 5 seconds. Calculate the total displacement.",
    answer: "First interval: s₁ = speed × time = 8 × 10 = 80 m. Second interval: Initial velocity u = 8 m/s, acceleration a = 2 m/s², and time t = 5 s. Using s₂ = ut + ½at², s₂ = (8 × 5) + ½ × 2 × 5² = 40 + 25 = 65 m. Total displacement = 80 + 65 = 145 m.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "Explain the difference between uniform circular motion and uniform linear motion, focusing on velocity and acceleration.",
    answer: "In uniform linear motion, an object travels along a straight line with constant velocity. Its speed and direction remain unchanged, so its acceleration is zero. In uniform circular motion, an object moves along a circular path at constant speed, but its direction continuously changes. Therefore, its velocity changes and it experiences acceleration.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A ball is thrown vertically upwards and returns to the point from which it was thrown. Describe how its distance, displacement, and velocity change during the journey.",
    answer: "As the ball moves upwards, its distance travelled and upward displacement increase, while its upward velocity decreases due to gravity. At the highest point, its instantaneous velocity becomes zero. As it falls, its distance continues increasing, but its upward displacement decreases. Its velocity is now directed downwards and increases in magnitude. When it returns to the starting point, its total displacement is zero, although the distance travelled is not zero.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "Derive the equation v² = u² + 2as for an object moving with constant acceleration.",
    answer: "We know that v = u + at, so t = (v - u) / a. The displacement is s = ((u + v) / 2) × t. Substituting the value of time: s = ((u + v) / 2) × ((v - u) / a). Therefore, 2as = (u + v)(v - u) = v² - u². Rearranging gives v² = u² + 2as.",
},
{
    chapter: 4,
    difficulty: "medium",
    length: "long",
    question: "A car moving at 20 m/s applies brakes and comes to rest with a uniform acceleration of -4 m/s². Calculate the time taken to stop and the stopping distance.",
    answer: "Given u = 20 m/s, v = 0 m/s, and a = -4 m/s². Time: Using v = u + at, 0 = 20 - 4t, so t = 5 s. Stopping distance: Using v² = u² + 2as, 0 = 20² + 2 × (-4) × s. Therefore, 8s = 400 and s = 50 m. The car takes 5 seconds to stop and travels 50 m while stopping.",
},

{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "Can an object have constant speed but changing velocity?",
    answer: "Yes. In uniform circular motion, speed remains constant but velocity changes continuously because its direction changes.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What does a negative slope on a velocity-time graph indicate?",
    answer: "It indicates negative acceleration, meaning acceleration acts in the chosen negative direction.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What does the area below the time axis on a velocity-time graph represent?",
    answer: "It represents negative displacement, indicating displacement in the direction opposite to the chosen positive direction.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "When is the magnitude of average velocity equal to average speed?",
    answer: "When the object travels along a straight line without changing its direction.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What is the acceleration of an object moving with uniform circular motion?",
    answer: "Its acceleration is directed towards the centre of the circular path and is called centripetal acceleration.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What does a steeper position-time graph indicate?",
    answer: "It indicates a greater magnitude of velocity.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "Can acceleration be non-zero when velocity is zero?",
    answer: "Yes. For example, at the highest point of a vertically thrown ball, its instantaneous velocity is zero but its acceleration due to gravity is non-zero.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What does a straight-line position-time graph with a negative slope represent?",
    answer: "It represents motion with constant negative velocity.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "What is the displacement of an object if the signed areas above and below a velocity-time graph's time axis are equal?",
    answer: "Zero, because the positive and negative displacements cancel each other.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "short",
    question: "Which equation of motion is most useful when time is not given?",
    answer: "v² = u² + 2as.",
},

{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A vehicle increases its velocity from 12 m/s to 30 m/s over a distance of 126 m. Calculate its uniform acceleration.",
    answer: "Using v² = u² + 2as: 30² = 12² + 2 × a × 126. 900 = 144 + 252a. 756 = 252a. Therefore, a = 3 m/s².",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A train moving at 15 m/s accelerates uniformly at 2 m/s² for 8 seconds. Calculate its final velocity and displacement.",
    answer: "Given u = 15 m/s, a = 2 m/s², and t = 8 s. Final velocity: v = u + at = 15 + 16 = 31 m/s. Displacement: s = ut + ½at² = (15 × 8) + ½ × 2 × 64 = 184 m.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A body moving at 24 m/s slows down uniformly at 3 m/s². How much time will it take to reach a velocity of 9 m/s?",
    answer: "Given u = 24 m/s, v = 9 m/s, and a = -3 m/s². Using v = u + at: 9 = 24 - 3t. Therefore, t = 5 seconds.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A velocity-time graph shows an object accelerating uniformly from 0 to 20 m/s in 10 seconds. Calculate the displacement during this interval.",
    answer: "Displacement = Area under the velocity-time graph = Area of triangle = ½ × 10 × 20 = 100 m.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "An object travels 60 m east in 5 seconds and then 40 m west in the next 5 seconds. Calculate its average speed and average velocity.",
    answer: "Total distance = 60 + 40 = 100 m. Total time = 10 s. Average speed = 100 / 10 = 10 m/s. Taking east as positive, displacement = 60 - 40 = 20 m east. Average velocity = 20 / 10 = 2 m/s east.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A car travels at 10 m/s for 5 seconds and then at 20 m/s for another 5 seconds in the same direction. Calculate its average speed.",
    answer: "First distance = 10 × 5 = 50 m. Second distance = 20 × 5 = 100 m. Total distance = 150 m. Total time = 10 s. Average speed = 150 / 10 = 15 m/s.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A ball is thrown vertically upwards with an initial velocity of 30 m/s. Taking g = 10 m/s², calculate the time taken to reach its highest point.",
    answer: "At the highest point, final velocity v = 0 m/s. Taking upward as positive, u = 30 m/s and a = -10 m/s². Using v = u + at: 0 = 30 - 10t. Therefore, t = 3 seconds.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A vehicle moves with an initial velocity of 5 m/s and covers 60 m in 5 seconds with uniform acceleration. Calculate its acceleration.",
    answer: "Using s = ut + ½at²: 60 = (5 × 5) + ½ × a × 25. 60 = 25 + 12.5a. 35 = 12.5a. Therefore, a = 2.8 m/s².",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A cyclist completes 4 revolutions of a circular track with a circumference of 200 m in 100 seconds. Calculate the average speed and average velocity.",
    answer: "Total distance = 4 × 200 = 800 m. Average speed = 800 / 100 = 8 m/s. Since the cyclist returns to the starting point after completing four revolutions, displacement is zero. Therefore, average velocity = 0 m/s.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "medium",
    question: "A velocity-time graph has a constant velocity of 12 m/s for 4 seconds, followed by uniform deceleration to zero in another 4 seconds. Calculate the total displacement.",
    answer: "First interval: Area of rectangle = 12 × 4 = 48 m. Second interval: Area of triangle = ½ × 4 × 12 = 24 m. Total displacement = 48 + 24 = 72 m.",
},

{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A car starts from rest and accelerates uniformly at 2 m/s² for 10 seconds. It then travels at constant velocity for 5 seconds before slowing down uniformly to rest in another 5 seconds. Calculate its total displacement.",
    answer: "First interval: u = 0, a = 2 m/s², t = 10 s. s₁ = ut + ½at² = 0 + ½ × 2 × 100 = 100 m. Final velocity = 0 + 2 × 10 = 20 m/s. Second interval: s₂ = 20 × 5 = 100 m. Third interval: Average velocity = (20 + 0) / 2 = 10 m/s. s₃ = 10 × 5 = 50 m. Total displacement = 100 + 100 + 50 = 250 m.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A train moving at 72 km/h applies brakes and stops after travelling 200 m. Calculate its uniform retardation and the time taken to stop.",
    answer: "Convert initial velocity: u = 72 × 5/18 = 20 m/s. Given v = 0 m/s and s = 200 m. Using v² = u² + 2as: 0 = 400 + 400a. Therefore, a = -1 m/s². Using v = u + at: 0 = 20 - t. Therefore, t = 20 seconds. Retardation = 1 m/s² and stopping time = 20 seconds.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A ball is thrown vertically upwards with a velocity of 40 m/s. Taking g = 10 m/s², calculate the maximum height reached and the total time taken to return to the starting point.",
    answer: "At maximum height, v = 0 m/s. Given u = 40 m/s and a = -10 m/s². Using v² = u² + 2as: 0 = 1600 - 20s. Therefore, maximum height s = 80 m. Time to reach the highest point: 0 = 40 - 10t, so t = 4 seconds. Assuming it returns to the same height, total time = 2 × 4 = 8 seconds.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A vehicle moves with an initial velocity of 8 m/s and accelerates uniformly at 2 m/s² for 6 seconds. It then continues at the final velocity for 4 seconds. Calculate the total distance travelled and average speed.",
    answer: "First interval: u = 8 m/s, a = 2 m/s², t = 6 s. s₁ = ut + ½at² = (8 × 6) + ½ × 2 × 36 = 84 m. Final velocity = 8 + 2 × 6 = 20 m/s. Second interval: s₂ = 20 × 4 = 80 m. Total distance = 84 + 80 = 164 m. Total time = 6 + 4 = 10 s. Average speed = 164 / 10 = 16.4 m/s.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A body starts from rest and accelerates uniformly at 4 m/s² for 5 seconds. It then decelerates uniformly at 2 m/s² until it comes to rest. Calculate the total distance travelled.",
    answer: "First interval: u = 0, a = 4 m/s², t = 5 s. Final velocity = 0 + 4 × 5 = 20 m/s. Distance = 0 + ½ × 4 × 25 = 50 m. Second interval: u = 20 m/s, v = 0, a = -2 m/s². Using v² = u² + 2as: 0 = 400 - 4s. Therefore, s = 100 m. Total distance = 50 + 100 = 150 m.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A velocity-time graph shows an object moving from 0 to 15 m/s uniformly in 5 seconds, maintaining that velocity for 4 seconds, and then slowing uniformly to -5 m/s over the next 4 seconds. Calculate its total displacement.",
    answer: "First interval: Triangle area = ½ × 5 × 15 = 37.5 m. Second interval: Rectangle area = 4 × 15 = 60 m. Third interval: The velocity changes from 15 m/s to -5 m/s. Signed displacement = Average velocity × Time = ((15 + (-5)) / 2) × 4 = 20 m. Total displacement = 37.5 + 60 + 20 = 117.5 m.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A car travelling at 25 m/s slows uniformly to 15 m/s over a distance of 100 m. Calculate its acceleration and the time taken for this change in velocity.",
    answer: "Given u = 25 m/s, v = 15 m/s, and s = 100 m. Using v² = u² + 2as: 225 = 625 + 200a. Therefore, a = -2 m/s². Using v = u + at: 15 = 25 - 2t. Therefore, t = 5 seconds. The acceleration is -2 m/s² and the time taken is 5 seconds.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A person walks 3 km east in 30 minutes and then 4 km north in 40 minutes. Calculate the total distance, magnitude of displacement, average speed, and magnitude of average velocity.",
    answer: "Total distance = 3 + 4 = 7 km. Since the two directions are perpendicular, displacement = √(3² + 4²) = 5 km. Total time = 30 + 40 = 70 minutes = 7/6 hours. Average speed = 7 ÷ (7/6) = 6 km/h. Magnitude of average velocity = 5 ÷ (7/6) = 30/7 ≈ 4.29 km/h.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "An object moves along a straight road. Its velocity increases uniformly from 5 m/s to 25 m/s in 10 seconds. It then maintains a constant velocity for 5 seconds. Calculate its total displacement and average velocity over the 15 seconds.",
    answer: "First interval: Average velocity = (5 + 25) / 2 = 15 m/s. Displacement = 15 × 10 = 150 m. Second interval: Displacement = 25 × 5 = 125 m. Total displacement = 150 + 125 = 275 m. Average velocity = 275 / 15 ≈ 18.33 m/s in the direction of motion.",
},
{
    chapter: 4,
    difficulty: "hard",
    length: "long",
    question: "A cyclist travels around a circular track of radius 14 m and completes half a revolution in 22 seconds. Calculate the distance travelled, displacement magnitude, average speed, and average velocity magnitude. Take π = 22/7.",
    answer: "Distance travelled = Half the circumference = πr = (22/7) × 14 = 44 m. Displacement magnitude = Diameter = 2 × 14 = 28 m. Average speed = 44 / 22 = 2 m/s. Magnitude of average velocity = 28 / 22 ≈ 1.27 m/s.",
},

{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is a mixture?",
    answer: "A mixture is formed when two or more substances are physically combined without forming a new substance.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is a homogeneous mixture?",
    answer: "A mixture that has a uniform composition throughout.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is a heterogeneous mixture?",
    answer: "A mixture that does not have a uniform composition throughout.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is a solution?",
    answer: "A homogeneous mixture of a solute and a solvent.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "Define solute.",
    answer: "A solute is the substance that gets dissolved in a solvent.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "Define solvent.",
    answer: "A solvent is the substance that dissolves a solute.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is concentration of a solution?",
    answer: "It is the amount of solute present in a given amount of solution.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is solubility?",
    answer: "Solubility is the maximum amount of a solute that can dissolve in a given amount of solvent at a specified temperature.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is a saturated solution?",
    answer: "A solution that contains the maximum amount of dissolved solute possible at a given temperature.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "short",
    question: "What is the Tyndall effect?",
    answer: "The scattering of light by particles of a colloid or suspension, making the path of light visible.",
},

{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between homogeneous and heterogeneous mixtures with examples.",
    answer: "A homogeneous mixture has a uniform composition throughout, such as salt dissolved in water. A heterogeneous mixture has a non-uniform composition, such as sand mixed with water.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between a solute and a solvent using sugar water as an example.",
    answer: "In sugar water, sugar is the solute because it dissolves, while water is the solvent because it dissolves the sugar.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What are the three main types of mixtures discussed in this chapter?",
    answer: "Solutions, suspensions, and colloids.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between a solution and a suspension?",
    answer: "A solution is homogeneous and its particles do not settle on standing. A suspension is heterogeneous and its particles can settle over time.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is a colloid? Give two examples.",
    answer: "A colloid is a mixture in which very small particles remain dispersed without settling easily. Milk and fog are examples.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is mass by mass percentage?",
    answer: "It is the mass of solute present in 100 units of mass of solution. Mass by mass percentage = (Mass of solute / Mass of solution) × 100.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is crystallisation?",
    answer: "Crystallisation is a method of obtaining a pure solid in the form of crystals from its solution.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is distillation?",
    answer: "Distillation is a separation method in which a liquid is converted into vapour by heating and then condensed back into liquid.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is paper chromatography used for?",
    answer: "It is used to separate the different components of a mixture, such as the different coloured substances present in ink.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "medium",
    question: "What is sublimation?",
    answer: "Sublimation is the direct change of a substance from solid to vapour without passing through the liquid state.",
},

{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain the difference between solutions, suspensions, and colloids.",
    answer: "Solutions are homogeneous mixtures with very small particles that do not settle on standing. Suspensions are heterogeneous mixtures with larger particles that can settle over time and can generally be separated by filtration. Colloids contain intermediate-sized particles that remain dispersed and do not settle easily. They scatter light, showing the Tyndall effect.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain the three common ways of expressing the concentration of a solution.",
    answer: "1. Mass by mass percentage (% m/m): (Mass of solute / Mass of solution) × 100. 2. Mass by volume percentage (% m/v): (Mass of solute in grams / Volume of solution in mL) × 100. 3. Volume by volume percentage (% v/v): (Volume of solute / Volume of solution) × 100. These expressions describe how much solute is present in a given amount of solution.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "What is solubility? Explain how temperature generally affects the solubility of solids and gases in liquids.",
    answer: "Solubility is the maximum amount of a substance that can dissolve in a given amount of solvent at a specified temperature. For most solid substances, solubility increases with increasing temperature. For gases, solubility generally decreases as temperature increases.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain how crystallisation can be used to obtain pure crystals of a solid from its solution.",
    answer: "First, a concentrated solution of the solid is prepared, often by heating. The solution is then allowed to cool slowly or evaporate under suitable conditions. As the solution becomes saturated, crystals begin to form. The crystals can be separated from the remaining liquid and dried. This method helps obtain a purer solid.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain the basic working of distillation with an example.",
    answer: "In distillation, a mixture is heated so that the component with the suitable boiling point changes into vapour. The vapour passes through a condenser, where it cools and changes back into liquid. The collected liquid is separated from the remaining components. For example, distillation can be used to obtain water from a salt-water solution.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Describe how a separating funnel is used to separate two immiscible liquids.",
    answer: "A mixture of two immiscible liquids is poured into a separating funnel and left undisturbed. The liquids form separate layers according to their densities. The lower layer is allowed to flow out through the stopcock into a container. The stopcock is closed when the boundary between the two layers reaches it, leaving the upper layer behind.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain how sublimation can be used to separate a mixture of camphor and sand.",
    answer: "Camphor undergoes sublimation when heated, changing directly from solid to vapour. Sand does not sublime under these conditions. The camphor vapour can be cooled on a suitable surface, where it changes directly back into solid camphor. Sand remains in the original container, allowing the two substances to be separated.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "What is centrifugation? Explain one application of this method.",
    answer: "Centrifugation is a method of separating components of a mixture by spinning it rapidly. The denser particles tend to move outward and separate from the lighter components. For example, centrifugation is used in laboratories to separate different components of blood.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Explain the Tyndall effect and describe how it helps distinguish a colloid from a true solution.",
    answer: "The Tyndall effect is the scattering of light by dispersed particles. When a beam of light passes through a colloid, its path becomes visible because the particles scatter the light. In a true solution, the particles are too small to scatter light in this way, so the path of the beam is not visible.",
},
{
    chapter: 5,
    difficulty: "easy",
    length: "long",
    question: "Describe how paper chromatography separates the different colours present in black ink.",
    answer: "A small spot of black ink is placed near the bottom of a strip of paper. The lower end of the paper is placed in a suitable solvent, keeping the ink spot above the solvent level. As the solvent rises through the paper, different components of the ink move at different rates. They separate into distinct coloured spots, showing that black ink contains multiple substances.",
},

{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why is air considered a homogeneous mixture?",
    answer: "Because its different gases are generally uniformly distributed throughout.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why is muddy water classified as a suspension?",
    answer: "Because it contains visible particles that can settle down when left undisturbed.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why can the components of a mixture usually be separated by physical methods?",
    answer: "Because they retain their individual properties and are not chemically combined.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "What happens to the solubility of most solid solutes when temperature increases?",
    answer: "It generally increases, although the extent varies from substance to substance.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why does a beam of light become visible when passed through a colloid?",
    answer: "The colloidal particles scatter the light, producing the Tyndall effect.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "What is the purpose of a condenser in distillation?",
    answer: "It cools the vapour and converts it back into liquid.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why is fractional distillation used instead of simple distillation for certain liquid mixtures?",
    answer: "It helps separate miscible liquids whose boiling points are close to each other.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "What property allows a separating funnel to separate two liquids?",
    answer: "The liquids are immiscible and form separate layers due to their different densities.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "Why does filtration not separate dissolved salt from water?",
    answer: "Dissolved salt particles are small enough to pass through the pores of ordinary filter paper.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "short",
    question: "What is the main principle behind paper chromatography?",
    answer: "Different components move at different rates because they have different affinities for the paper and the solvent.",
},

{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "A solution contains 20 g of salt in 180 g of water. Calculate its mass by mass percentage.",
    answer: "Mass of solution = 20 + 180 = 200 g. Mass by mass percentage = (20 / 200) × 100 = 10%.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "A solution contains 15 g of sugar in 100 mL of solution. Calculate its mass by volume percentage.",
    answer: "Mass by volume percentage = (Mass of solute in grams / Volume of solution in mL) × 100 = (15 / 100) × 100 = 15%.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "A drink contains 25 mL of alcohol in 100 mL of solution. Find its volume by volume percentage.",
    answer: "Volume by volume percentage = (25 / 100) × 100 = 25%.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "Differentiate between evaporation and crystallisation as methods of obtaining a solid from a solution.",
    answer: "Evaporation removes the solvent to leave the dissolved solid behind. Crystallisation involves forming crystals from a concentrated solution and can help obtain a purer solid.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "Why is fractional distillation suitable for separating a mixture of liquids with close boiling points?",
    answer: "The fractionating column allows repeated vaporisation and condensation. This improves separation because the vapour becomes richer in the more volatile component.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "How can a mixture of sand, salt, and water be separated to obtain both sand and salt?",
    answer: "First, filter the mixture to separate the sand. Then evaporate some water from the filtrate and allow it to cool so that salt crystals can form.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "Explain why a colloid does not settle down easily, unlike a suspension.",
    answer: "Colloidal particles are much smaller than suspension particles and remain dispersed due to their continuous movement and interactions with the surrounding medium.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "How does centrifugation help separate the components of blood?",
    answer: "Blood is spun rapidly in a centrifuge. Its components separate into layers according to their densities, allowing them to be collected separately.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "Why is a small amount of ink placed near the bottom of the paper in paper chromatography?",
    answer: "The spot must remain above the solvent level so that the ink does not dissolve directly into the solvent container. The rising solvent then carries its components along the paper.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "medium",
    question: "Why can camphor be separated from sand using sublimation?",
    answer: "Camphor changes directly from solid to vapour on heating, while sand does not. The camphor vapour can then be cooled to obtain solid camphor.",
},

{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "A student dissolves 30 g of salt in 270 g of water. Calculate the mass by mass percentage of the solution. Also explain what the result means.",
    answer: "Mass of solute = 30 g. Mass of solvent = 270 g. Total mass of solution = 30 + 270 = 300 g. Mass by mass percentage = (30 / 300) × 100 = 10%. This means that 10 g of salt is present in every 100 g of this solution.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "A student adds sugar to water and keeps stirring. Initially, all the sugar dissolves, but after adding more sugar, some remains undissolved. Explain this observation using the concepts of solubility and saturation.",
    answer: "Initially, the water can dissolve the added sugar because the solution has not reached its solubility limit. As more sugar is added, the solution becomes increasingly concentrated. Eventually, it reaches saturation, meaning it contains the maximum amount of dissolved sugar possible at that temperature. Any additional sugar remains undissolved.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Explain how the solubility of gases in water changes with temperature and pressure. Give one everyday example.",
    answer: "The solubility of most gases in water decreases when temperature increases. It generally increases when pressure increases. For example, carbon dioxide is dissolved in soft drinks under high pressure. When the bottle is opened, the pressure decreases and carbon dioxide escapes as bubbles.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Describe how simple distillation can be used to obtain pure water from seawater. Why does the salt not collect with the water?",
    answer: "Seawater is heated in a distillation apparatus. Water changes into vapour and passes through a condenser, where it cools and becomes liquid again. The pure water is collected in a separate container. Dissolved salt does not evaporate along with the water under these conditions, so it remains in the original container.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "A mixture contains oil and water. Explain how a separating funnel can be used to separate them and why this method works.",
    answer: "Oil and water are immiscible, meaning they do not mix uniformly. When poured into a separating funnel and left undisturbed, they form two layers. Water, being denser than most oils, forms the lower layer. The stopcock is opened to release the lower water layer, and it is closed when the boundary between the liquids reaches the outlet. The oil remains in the funnel.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Explain the difference between simple distillation and fractional distillation. Give one suitable use of each.",
    answer: "Simple distillation is generally used to separate a liquid from dissolved solids or from another liquid with a sufficiently different boiling point. Fractional distillation is used to separate miscible liquids with close boiling points. Simple distillation can be used to obtain water from salt water, while fractional distillation is used to separate the components of crude petroleum.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Describe the steps involved in separating the different pigments present in a leaf using paper chromatography.",
    answer: "First, pigments are extracted from a leaf using a suitable solvent. A small spot of the extract is placed near the bottom of a strip of chromatography paper. The lower end of the paper is placed in a suitable solvent, keeping the spot above the solvent level. As the solvent rises, different pigments travel different distances because they have different affinities for the paper and solvent. Separate coloured bands become visible.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Explain how the size of dispersed particles helps distinguish between solutions, colloids, and suspensions.",
    answer: "Solutions contain extremely small solute particles, generally smaller than 1 nm, and are homogeneous. Colloids have intermediate-sized particles, generally around 1–1000 nm, which remain dispersed and scatter light. Suspensions have larger particles, generally greater than 1000 nm, which may settle down on standing. Thus, particle size influences their appearance and behaviour.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "A student wants to separate a mixture containing iron filings, sand, and common salt. Describe a suitable sequence of separation methods.",
    answer: "First, use a magnet to remove the iron filings. Add water to the remaining mixture so that the salt dissolves while the sand remains undissolved. Filter the mixture to collect the sand as residue. Finally, evaporate some water from the filtrate and allow it to cool to obtain salt crystals.",
},
{
    chapter: 5,
    difficulty: "medium",
    length: "long",
    question: "Explain why crystallisation is often preferred over simply evaporating a solution to dryness when obtaining a pure solid.",
    answer: "Crystallisation allows a dissolved solid to form crystals under controlled conditions. Many impurities remain dissolved in the remaining liquid, which can be separated from the crystals. Evaporating a solution completely may leave impurities mixed with the solid and may also damage substances that are affected by strong heating. Therefore, crystallisation is often more suitable for obtaining purer solids.",
},

{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why can two solutions have the same concentration but different total amounts of solute?",
    answer: "Concentration represents the proportion of solute in a solution, not the total quantity. Different volumes of solutions can have the same concentration but contain different masses of solute.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why does a saturated solution become unsaturated when more solvent is added?",
    answer: "Adding solvent increases the amount of solvent available to dissolve the solute, reducing the concentration below the saturation limit.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why is filtration ineffective for separating dissolved sugar from water?",
    answer: "Dissolved sugar particles are extremely small and pass through ordinary filter paper along with water.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why does a colloid scatter light while a true solution generally does not?",
    answer: "Colloidal particles are large enough to scatter visible light, whereas particles in a true solution are too small to produce noticeable scattering.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "What happens to the solubility of a gas when the pressure above a liquid increases?",
    answer: "The solubility of the gas generally increases.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why must the ink spot remain above the solvent level during paper chromatography?",
    answer: "Otherwise, the ink may dissolve directly into the solvent instead of travelling up the paper with it.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Which property makes fractional distillation effective for separating miscible liquids?",
    answer: "The difference in their boiling points, along with repeated vaporisation and condensation in the fractionating column.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why is a mixture of oil and water unsuitable for separation by ordinary filtration?",
    answer: "Both are liquids that pass through filter paper. Their immiscibility allows them to be separated using a separating funnel instead.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why does a suspension usually leave a residue after filtration?",
    answer: "Its particles are sufficiently large to be trapped by the pores of filter paper.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "short",
    question: "Why is crystallisation generally carried out using a concentrated solution?",
    answer: "A concentrated solution is closer to saturation, so crystals can form more readily when conditions such as temperature change.",
},

{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A solution contains 40 g of salt and 160 g of water. If 50 g of water evaporates, calculate the new mass by mass percentage of salt.",
    answer: "Initial mass of solution = 40 + 160 = 200 g. After evaporation, water = 160 - 50 = 110 g. New mass of solution = 40 + 110 = 150 g. Percentage = (40 / 150) × 100 = 26.67%.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A student mixes 20 g of sugar with 180 g of water. How much additional sugar must be dissolved to make the solution 20% sugar by mass, assuming all the added sugar dissolves?",
    answer: "Let the additional sugar be x g. Then (20 + x) / (200 + x) × 100 = 20. Solving gives 20 + x = 40 + 0.2x, so 0.8x = 20 and x = 25 g.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A mixture contains salt, sand, and iron filings. Why should a magnet be used before adding water?",
    answer: "A magnet can directly remove the iron filings while the mixture is dry. Removing them first makes the remaining separation steps simpler and prevents unnecessary contamination.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A student heats a saturated solution and observes that more solute dissolves. What does this suggest about the solubility of the solute?",
    answer: "It suggests that the solubility of the solute increases with temperature, allowing more solute to dissolve in the heated solvent.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "Why might simple distillation fail to completely separate two miscible liquids with very close boiling points?",
    answer: "Their boiling points are too close, so both liquids may vaporise together. Fractional distillation provides repeated vaporisation and condensation for better separation.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A student observes that a beam of light is visible in milk diluted with water but not in salt water. Explain why.",
    answer: "Diluted milk is a colloid whose particles scatter light, producing the Tyndall effect. Salt water is a true solution, whose dissolved particles do not scatter visible light noticeably.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A solution contains 12 g of solute in 80 mL of solution. Calculate its mass by volume percentage.",
    answer: "Mass by volume percentage = (12 / 80) × 100 = 15%.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "Why can centrifugation separate components that ordinary filtration may not separate efficiently?",
    answer: "Centrifugation uses rapid spinning to separate dispersed components according to their densities. It can help separate very fine particles that settle slowly under gravity.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "A student obtains crystals from a solution but finds that they still contain impurities. Suggest a way to improve their purity.",
    answer: "The crystals can be dissolved again in a suitable hot solvent and crystallised slowly. This recrystallisation can leave many impurities behind in the remaining solution.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "medium",
    question: "Why does opening a bottle of carbonated drink cause bubbles to appear, even without heating it?",
    answer: "Opening the bottle reduces the pressure above the liquid. The solubility of carbon dioxide decreases, so dissolved gas escapes as bubbles.",
},

{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A mixture contains 15 g of salt, 25 g of sand, and 10 g of iron filings. Describe a complete separation procedure and calculate the mass percentage of each component in the original mixture.",
    answer: "First, use a magnet to remove the iron filings. Add water to the remaining mixture so that salt dissolves while sand remains undissolved. Filter the mixture to collect sand. Evaporate the water from the filtrate and obtain salt. Original mass = 15 + 25 + 10 = 50 g. Salt percentage = (15/50) × 100 = 30%. Sand percentage = (25/50) × 100 = 50%. Iron percentage = (10/50) × 100 = 20%.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student prepares 250 g of a 12% salt solution by mass. Calculate the mass of salt and water required. If another 50 g of water is added, calculate the new concentration.",
    answer: "Initial salt mass = (12/100) × 250 = 30 g. Water mass = 250 - 30 = 220 g. After adding 50 g water, total solution mass = 300 g while salt remains 30 g. New concentration = (30/300) × 100 = 10% by mass.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student is given a mixture of two miscible liquids with boiling points of 78°C and 100°C. Explain which distillation method would be suitable and describe how it works.",
    answer: "Simple distillation may be suitable because the boiling points differ considerably. On heating, the liquid with the lower boiling point vaporises more readily. Its vapour passes into a condenser, cools, and is collected as liquid. The higher-boiling component largely remains behind initially. Fractional distillation can provide better separation when necessary.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student wants to obtain pure water from a mixture containing water, dissolved salt, and suspended sand. Describe the correct sequence of separation methods and explain why the order matters.",
    answer: "First, filter the mixture to remove suspended sand. The filtrate contains salt dissolved in water. Next, use simple distillation: heat the filtrate so that water becomes vapour, then pass the vapour through a condenser to collect pure water. Filtering first prevents sand from interfering with the heating process and keeps the distillation apparatus cleaner.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student performs paper chromatography on a coloured mixture and observes three separate spots. What can be concluded from this observation? Explain why the spots travel different distances.",
    answer: "The mixture contains at least three components that can be separated under the conditions used. The components travel different distances because they have different attractions towards the stationary paper and the moving solvent. A component that is more strongly carried by the solvent generally travels farther than one that is more strongly attracted to the paper.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A saturated solution of a solid is prepared at a high temperature and then cooled slowly. Explain why crystals may form and how this process can help purify the solid.",
    answer: "For many solids, solubility decreases as temperature decreases. Therefore, a solution saturated at a high temperature may contain more dissolved solute than can remain dissolved at the lower temperature. The excess solute separates as crystals. Many impurities may remain dissolved in the liquid, allowing the crystals to be separated and dried.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student has three unlabelled samples: salt water, diluted milk, and muddy water. Describe experiments to identify each sample using filtration and the Tyndall effect.",
    answer: "Pass a beam of light through each sample in a dim environment. Salt water will not show a visible light path because it is a true solution. Diluted milk will scatter light because it is a colloid, showing the Tyndall effect. Muddy water may also scatter light because it contains suspended particles. Next, filter the samples. Muddy water leaves visible residue, while salt water and diluted milk do not separate completely by ordinary filtration. Combining both observations helps identify the three samples.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student dissolves 30 g of a substance in 120 g of water at a certain temperature. At that temperature, the maximum amount that can dissolve is 20 g per 100 g of water. Determine whether the solution is saturated and calculate the mass of undissolved substance.",
    answer: "Maximum solute that can dissolve in 120 g water = (20/100) × 120 = 24 g. The student added 30 g, which exceeds the solubility limit. Therefore, the solution is saturated and 30 - 24 = 6 g of substance remains undissolved.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A mixture contains two immiscible liquids of different densities and a solid that does not dissolve in either liquid. Explain a possible sequence of methods to separate all three components.",
    answer: "First, allow the mixture to stand so that the two liquids form separate layers and the solid settles or remains suspended. Use a separating funnel to drain the lower liquid from the upper one. The solid can then be separated from the liquid containing it by filtration, provided it is insoluble and can be retained by the filter paper. The exact sequence may be adjusted depending on whether the solid settles in one layer or at the boundary.",
},
{
    chapter: 5,
    difficulty: "hard",
    length: "long",
    question: "A student claims that every mixture can be separated using filtration or evaporation. Explain why this statement is incorrect, using at least three examples of mixtures and suitable separation methods.",
    answer: "The statement is incorrect because different mixtures have different physical properties. Iron filings and sand can be separated using a magnet. Oil and water can be separated using a separating funnel because they are immiscible and have different densities. Two miscible liquids with different boiling points may require distillation. Coloured components of ink can be separated using paper chromatography. Therefore, the separation method must be selected according to the properties of the components.",
},

{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is force?",
    answer: "Force is a push or pull that can change or tend to change the state of motion or shape of an object.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of force?",
    answer: "The newton (N).",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "Which instrument is commonly used to measure force?",
    answer: "A spring balance.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is one newton of force?",
    answer: "It is the force that produces an acceleration of 1 m/s² in an object of mass 1 kg.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is inertia?",
    answer: "Inertia is the tendency of an object to resist a change in its state of rest or motion.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "Who formulated the three laws of motion?",
    answer: "Sir Isaac Newton.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "State Newton's first law of motion.",
    answer: "An object remains at rest or in uniform motion in a straight line unless acted upon by an unbalanced external force.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is momentum?",
    answer: "Momentum is the product of the mass and velocity of an object.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "What is the formula for weight?",
    answer: "Weight = Mass × Acceleration due to gravity, or W = mg.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "short",
    question: "State Newton's third law of motion.",
    answer: "For every action, there is an equal and opposite reaction.",
},

{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between balanced and unbalanced forces.",
    answer: "Balanced forces have zero resultant force and do not change an object's state of motion. Unbalanced forces have a non-zero resultant force and can change its motion.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Why is force considered a vector quantity?",
    answer: "Force has both magnitude and direction. Therefore, its effect depends on how large it is and in which direction it acts.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "How does the mass of an object affect its inertia?",
    answer: "Greater mass means greater inertia. A heavier object is generally more resistant to changes in its state of motion.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "What happens to an object's motion when an unbalanced force acts on it?",
    answer: "Its velocity changes. It may speed up, slow down, or change direction.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Write Newton's second law of motion in mathematical form.",
    answer: "For a constant mass, F = ma, where F is the net force, m is mass, and a is acceleration.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "What is the relationship between momentum, mass, and velocity?",
    answer: "Momentum is equal to mass multiplied by velocity. Mathematically, p = mv.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Why do passengers tend to move forward when a moving bus stops suddenly?",
    answer: "Their bodies tend to remain in motion due to inertia, even when the bus stops.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Why does a freely falling object accelerate towards Earth?",
    answer: "Earth's gravitational force acts on the object, producing acceleration towards its centre.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "Do action and reaction forces cancel each other? Explain briefly.",
    answer: "No. They act on two different objects, so they do not cancel each other on a single object.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between mass and weight?",
    answer: "Mass is the amount of matter in an object and is measured in kilograms. Weight is the gravitational force acting on it and is measured in newtons.",
},

{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Explain Newton's first law of motion with two everyday examples.",
    answer: "Newton's first law states that an object remains at rest or continues moving uniformly in a straight line unless acted upon by an unbalanced external force. For example, a stationary football does not move until someone kicks it. Similarly, a moving bicycle slows down when brakes are applied because an opposing force acts on it.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Explain Newton's second law of motion and write its mathematical expression.",
    answer: "Newton's second law states that the rate of change of momentum of an object is proportional to the net external force acting on it and occurs in the direction of that force. For a constant mass, it is expressed as F = ma, where F is net force, m is mass, and a is acceleration. This means that greater force produces greater acceleration for the same mass.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Explain Newton's third law of motion with two examples.",
    answer: "Newton's third law states that whenever one object exerts a force on another object, the second object exerts an equal and opposite force on the first. For example, when a swimmer pushes water backwards, the water pushes the swimmer forwards. Similarly, when a person walks, their feet push the ground backwards and the ground exerts a forward force on them.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "What is inertia? Explain its three types with suitable examples.",
    answer: "Inertia is the tendency of an object to resist a change in its state of rest or motion. 1. Inertia of rest: A passenger tends to remain at rest when a bus starts suddenly. 2. Inertia of motion: A passenger tends to move forward when a moving bus stops suddenly. 3. Inertia of direction: A passenger tends to lean sideways when a moving vehicle takes a sharp turn.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Explain the relationship between force, mass, and acceleration using Newton's second law.",
    answer: "According to Newton's second law, F = ma. For a fixed mass, acceleration increases when the net force increases. For a fixed force, acceleration decreases when mass increases. Therefore, acceleration is directly proportional to net force and inversely proportional to mass.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Define momentum and explain how it depends on the mass and velocity of an object.",
    answer: "Momentum is the product of the mass and velocity of an object. It is represented by p = mv and its SI unit is kg m/s. For the same velocity, an object with greater mass has greater momentum. Similarly, for the same mass, an object moving faster has greater momentum.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "What is weight? Explain how it depends on mass and gravitational acceleration.",
    answer: "Weight is the gravitational force with which a celestial body attracts an object. It is calculated using W = mg, where m is mass and g is acceleration due to gravity. Weight increases with mass and also depends on the gravitational acceleration at the location. Its SI unit is the newton.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "A force of 20 N acts on an object of mass 5 kg. Calculate its acceleration.",
    answer: "Given: Force = 20 N and mass = 5 kg. According to Newton's second law, F = ma. Therefore, a = F/m = 20/5 = 4 m/s². The acceleration of the object is 4 m/s².",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "Explain why action and reaction forces do not cancel each other even though they are equal and opposite.",
    answer: "According to Newton's third law, action and reaction forces are equal in magnitude and opposite in direction. However, they act on two different objects. Forces can cancel each other only when they act on the same object. Therefore, action and reaction forces do not cancel each other.",
},
{
    chapter: 6,
    difficulty: "easy",
    length: "long",
    question: "A 2 kg object is moving with a velocity of 5 m/s. Calculate its momentum and explain what the result represents.",
    answer: "Given: Mass = 2 kg and velocity = 5 m/s. Momentum = Mass × Velocity = 2 × 5 = 10 kg m/s. The object's momentum is 10 kg m/s in the direction of its motion. Momentum describes the quantity of motion possessed by the object.",
},

{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "Why does a cricket player move their hands backwards while catching a fast ball?",
    answer: "Moving the hands backwards increases the time taken to stop the ball, reducing the force experienced by the hands.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "Why are seat belts important when a moving car stops suddenly?",
    answer: "They prevent passengers from moving forward due to inertia of motion.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "What is the momentum of an object at rest?",
    answer: "Zero, because its velocity is zero.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "Can an object have momentum without having kinetic energy?",
    answer: "No. An object with momentum has non-zero velocity and therefore has kinetic energy.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "What happens to acceleration if the net force on an object is doubled while its mass remains constant?",
    answer: "Its acceleration doubles.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "What is the net force on an object moving with constant velocity in a straight line?",
    answer: "Zero, because its acceleration is zero.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "Why does a gun recoil when a bullet is fired?",
    answer: "The bullet moves forward while the gun experiences an equal and opposite force, producing backward recoil.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "Why is it easier to push an empty shopping cart than a loaded one?",
    answer: "The loaded cart has greater mass and inertia, so more force is needed to produce the same acceleration.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "What is the SI unit of momentum?",
    answer: "Kilogram metre per second (kg m/s).",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "short",
    question: "What happens to the weight of an object if its mass is doubled at the same location?",
    answer: "Its weight also doubles because W = mg.",
},

{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A force of 30 N acts on a body of mass 6 kg. Calculate its acceleration.",
    answer: "Using F = ma, a = F/m = 30/6 = 5 m/s².",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A 4 kg object accelerates at 3 m/s². Calculate the net force acting on it.",
    answer: "Using F = ma, F = 4 × 3 = 12 N.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "Calculate the momentum of a 5 kg object moving at 8 m/s.",
    answer: "Momentum = mv = 5 × 8 = 40 kg m/s.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A body of mass 10 kg is acted upon by a force of 50 N. What acceleration will it acquire?",
    answer: "Acceleration = F/m = 50/10 = 5 m/s².",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A 2 kg object changes its velocity from 3 m/s to 7 m/s. Calculate the change in momentum.",
    answer: "Initial momentum = 2 × 3 = 6 kg m/s. Final momentum = 2 × 7 = 14 kg m/s. Change in momentum = 14 - 6 = 8 kg m/s.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "Why does a person fall forward when a moving bus stops suddenly, but fall backward when it starts suddenly?",
    answer: "When the bus stops, the upper body tends to continue moving due to inertia of motion. When it starts, the lower body moves with the bus while the upper body tends to remain at rest due to inertia of rest.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A force of 100 N acts on a 20 kg object. If the force is reduced to 50 N, what happens to its acceleration?",
    answer: "Initially, acceleration = 100/20 = 5 m/s². After reduction, acceleration = 50/20 = 2.5 m/s². The acceleration becomes half.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "Calculate the weight of a 12 kg object on Earth. Take g = 9.8 m/s².",
    answer: "Weight = mg = 12 × 9.8 = 117.6 N.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "Two objects have equal masses, but one moves twice as fast as the other. Compare their momenta.",
    answer: "Since momentum = mass × velocity, the object moving twice as fast has twice the momentum.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "medium",
    question: "A 1,000 kg car accelerates at 2 m/s². Calculate the net force acting on it.",
    answer: "Using F = ma, F = 1000 × 2 = 2000 N.",
},

{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "Explain how Newton's second law leads to the mathematical expression F = ma for an object of constant mass.",
    answer: "Newton's second law states that the net force acting on an object is proportional to the rate of change of its momentum. Momentum p = mv. For constant mass, change in momentum = m(v - u), where u and v are initial and final velocities. Rate of change of momentum = m(v - u)/t = m × a. Therefore, force is proportional to ma. In SI units, the proportionality constant is 1, giving F = ma.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "A 1,500 kg car moving at 20 m/s is brought to rest in 5 seconds. Calculate its acceleration and the braking force acting on it.",
    answer: "Given: Mass = 1500 kg, initial velocity = 20 m/s, final velocity = 0 m/s, time = 5 s. Acceleration = (v - u)/t = (0 - 20)/5 = -4 m/s². Force = ma = 1500 × (-4) = -6000 N. The braking force has a magnitude of 6000 N and acts opposite to the initial motion.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "A ball of mass 0.5 kg moving at 10 m/s is stopped in 0.2 seconds. Calculate the change in momentum and the average force applied.",
    answer: "Initial momentum = 0.5 × 10 = 5 kg m/s. Final momentum = 0. Change in momentum = 0 - 5 = -5 kg m/s. Average force = Change in momentum / Time = -5/0.2 = -25 N. The force has a magnitude of 25 N and acts opposite to the ball's initial motion.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "Explain why a heavy truck requires more force than a small car to produce the same acceleration.",
    answer: "According to Newton's second law, F = ma. For the same acceleration, the required force is directly proportional to mass. A truck has much greater mass than a small car, so a greater net force is needed to produce the same acceleration.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "A 10 kg object is moving at 4 m/s. A constant force of 20 N acts in the direction of its motion for 3 seconds. Calculate its final velocity and final momentum.",
    answer: "Given: Mass = 10 kg, initial velocity = 4 m/s, force = 20 N, time = 3 s. Acceleration = F/m = 20/10 = 2 m/s². Final velocity = u + at = 4 + (2 × 3) = 10 m/s. Final momentum = mv = 10 × 10 = 100 kg m/s.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "A 2 kg ball moving at 6 m/s collides with a wall and rebounds at 4 m/s in the opposite direction. Calculate the change in momentum.",
    answer: "Taking the initial direction as positive: Initial momentum = 2 × 6 = 12 kg m/s. Final momentum = 2 × (-4) = -8 kg m/s. Change in momentum = -8 - 12 = -20 kg m/s. Its magnitude is 20 kg m/s.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "Explain how the principle of conservation of momentum is related to Newton's third law of motion.",
    answer: "Newton's third law states that interacting objects exert equal and opposite forces on each other. These forces act for the same time interval, producing equal and opposite changes in momentum. Therefore, the total momentum of an isolated system remains constant, provided no external net force acts on it. This is the principle of conservation of momentum.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "A 60 kg person stands on Earth. Calculate their weight. If the same person goes to a place where gravitational acceleration is 4 m/s², calculate their new weight and explain whether their mass changes.",
    answer: "On Earth, taking g = 9.8 m/s²: Weight = 60 × 9.8 = 588 N. At the new place, weight = 60 × 4 = 240 N. The person's mass remains 60 kg because mass does not depend on location. Weight changes because gravitational acceleration changes.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "Two forces of 25 N and 15 N act on an object in opposite directions. If its mass is 5 kg, calculate the net force and acceleration.",
    answer: "Net force = 25 - 15 = 10 N, directed towards the larger force. Acceleration = F/m = 10/5 = 2 m/s² in the direction of the 25 N force.",
},
{
    chapter: 6,
    difficulty: "medium",
    length: "long",
    question: "Explain why airbags reduce the risk of injury during a sudden collision using the concept of change in momentum and time.",
    answer: "During a collision, a passenger's momentum must decrease to zero. The change in momentum is approximately the same whether or not an airbag is present. An airbag increases the time over which this change occurs. Since average force = change in momentum / time, increasing the stopping time reduces the average force experienced by the passenger.",
},

{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Can an object have zero net force while still moving? Explain.",
    answer: "Yes. An object can move with constant velocity when the net force acting on it is zero.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Two objects have equal momentum but different masses. Which one has greater velocity?",
    answer: "The object with smaller mass has greater velocity because p = mv.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Why does a person jumping from a moving vehicle tend to fall forward?",
    answer: "Due to inertia of motion, the person's body continues moving forward even after their feet touch the ground.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "What happens to the acceleration of an object if both its net force and mass are doubled?",
    answer: "Its acceleration remains unchanged because a = F/m.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Why is momentum considered a vector quantity?",
    answer: "Because momentum is the product of mass and velocity, and velocity has both magnitude and direction.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Can two objects exert equal forces on each other but experience different accelerations?",
    answer: "Yes. Their accelerations can differ if their masses are different, according to Newton's second law.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Why does a loaded truck require a greater braking force than an empty truck moving at the same speed if both must stop in the same time?",
    answer: "The loaded truck has greater momentum and therefore requires a greater change in momentum per unit time.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "What is the direction of the net force when an object moves in a circular path at constant speed?",
    answer: "Towards the centre of the circular path.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "Why does a falling object accelerate even though its mass remains constant?",
    answer: "Earth's gravitational force produces a net downward force, causing the object to accelerate.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "short",
    question: "If an object's velocity doubles while its mass remains constant, how does its momentum change?",
    answer: "Its momentum doubles because momentum is directly proportional to velocity.",
},

{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 5 kg object initially at rest is acted upon by a force of 20 N for 4 seconds. Calculate its final velocity and momentum.",
    answer: "Acceleration = F/m = 20/5 = 4 m/s². Final velocity = u + at = 0 + (4 × 4) = 16 m/s. Momentum = mv = 5 × 16 = 80 kg m/s.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 0.2 kg ball moving at 15 m/s is brought to rest in 0.1 seconds. Calculate the average stopping force.",
    answer: "Initial momentum = 0.2 × 15 = 3 kg m/s. Final momentum = 0. Change in momentum = -3 kg m/s. Average force = -3/0.1 = -30 N. The force has a magnitude of 30 N opposite to the initial motion.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 10 kg object moving at 6 m/s is acted upon by a constant opposing force of 20 N. Calculate the time required to stop it.",
    answer: "Acceleration = -20/10 = -2 m/s². Using v = u + at: 0 = 6 - 2t. Therefore, t = 3 seconds.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 2 kg object moving at 5 m/s collides with a stationary 3 kg object. If they move together after collision, calculate their common velocity.",
    answer: "Initial total momentum = (2 × 5) + (3 × 0) = 10 kg m/s. Total mass after collision = 2 + 3 = 5 kg. Using conservation of momentum, common velocity = 10/5 = 2 m/s.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 1,200 kg car moving at 15 m/s is brought to rest in 3 seconds. Calculate the average braking force.",
    answer: "Acceleration = (0 - 15)/3 = -5 m/s². Force = ma = 1200 × (-5) = -6000 N. The braking force has a magnitude of 6000 N.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "An object of mass 4 kg has a momentum of 28 kg m/s. Calculate its velocity and kinetic energy.",
    answer: "Velocity = p/m = 28/4 = 7 m/s. Kinetic energy = ½mv² = ½ × 4 × 7² = 98 J.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A force of 40 N acts on a 5 kg object initially moving at 2 m/s in the same direction for 3 seconds. Find its final velocity.",
    answer: "Acceleration = F/m = 40/5 = 8 m/s². Final velocity = u + at = 2 + (8 × 3) = 26 m/s.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 60 kg person has a weight of 480 N on another planet. Calculate the gravitational acceleration on that planet.",
    answer: "Using W = mg, g = W/m = 480/60 = 8 m/s².",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "Two objects of masses 2 kg and 6 kg experience the same net force of 12 N. Calculate their accelerations and compare them.",
    answer: "For the 2 kg object, acceleration = 12/2 = 6 m/s². For the 6 kg object, acceleration = 12/6 = 2 m/s². The lighter object has three times the acceleration.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "medium",
    question: "A 0.5 kg ball moving at 8 m/s rebounds in the opposite direction at 6 m/s. Calculate the magnitude of its change in momentum.",
    answer: "Taking the initial direction as positive: Initial momentum = 0.5 × 8 = 4 kg m/s. Final momentum = 0.5 × (-6) = -3 kg m/s. Change = -3 - 4 = -7 kg m/s. Magnitude = 7 kg m/s.",
},

{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 2,000 kg car moving at 25 m/s is brought to rest by a constant braking force in 10 seconds. Calculate its acceleration, braking force, and change in momentum.",
    answer: "Given: Mass = 2000 kg, initial velocity = 25 m/s, final velocity = 0 m/s, time = 10 s. Acceleration = (v - u)/t = (0 - 25)/10 = -2.5 m/s². Braking force = ma = 2000 × (-2.5) = -5000 N. Initial momentum = 2000 × 25 = 50,000 kg m/s. Final momentum = 0. Change in momentum = -50,000 kg m/s.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 4 kg object moving at 10 m/s collides with a stationary 6 kg object. They stick together after collision. Calculate their common velocity and explain which principle is used.",
    answer: "Initial total momentum = (4 × 10) + (6 × 0) = 40 kg m/s. Combined mass = 4 + 6 = 10 kg. By conservation of momentum, final momentum = initial momentum. Therefore, 10 × v = 40, giving v = 4 m/s. The two objects move together at 4 m/s in the original direction of the first object.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 1,500 kg vehicle moving at 20 m/s experiences a constant opposing force of 5,000 N. Calculate the time required to stop and the distance travelled before stopping.",
    answer: "Acceleration = -5000/1500 = -10/3 m/s². Using v = u + at: 0 = 20 - (10/3)t, so t = 6 seconds. Using s = ut + ½at²: s = 20 × 6 + ½ × (-10/3) × 36 = 120 - 60 = 60 m. The vehicle takes 6 seconds and travels 60 m before stopping.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 0.1 kg ball moving at 20 m/s strikes a wall and rebounds at 15 m/s. If the contact time is 0.05 seconds, calculate the average force exerted on the ball.",
    answer: "Taking the initial direction as positive: Initial momentum = 0.1 × 20 = 2 kg m/s. Final momentum = 0.1 × (-15) = -1.5 kg m/s. Change in momentum = -1.5 - 2 = -3.5 kg m/s. Average force = -3.5/0.05 = -70 N. The force has a magnitude of 70 N and acts opposite to the initial direction.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 3 kg object moving at 4 m/s is acted upon by a force of 15 N in the direction of motion for 2 seconds. Calculate its final velocity, final momentum, and change in momentum.",
    answer: "Acceleration = F/m = 15/3 = 5 m/s². Final velocity = u + at = 4 + (5 × 2) = 14 m/s. Initial momentum = 3 × 4 = 12 kg m/s. Final momentum = 3 × 14 = 42 kg m/s. Change in momentum = 42 - 12 = 30 kg m/s.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 50 kg person jumps from a stationary boat of mass 200 kg. If the person moves forward at 4 m/s, calculate the recoil velocity of the boat. Assume no external horizontal force acts on the system.",
    answer: "Initially, total momentum = 0 because both are at rest. By conservation of momentum: (50 × 4) + (200 × v) = 0. Therefore, 200v = -200 and v = -1 m/s. The boat recoils at 1 m/s in the direction opposite to the person's motion.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 5 kg object initially at rest is acted upon by a net force of 25 N for 4 seconds. Calculate its acceleration, final velocity, final momentum, and displacement.",
    answer: "Acceleration = F/m = 25/5 = 5 m/s². Final velocity = u + at = 0 + (5 × 4) = 20 m/s. Final momentum = mv = 5 × 20 = 100 kg m/s. Displacement = ut + ½at² = 0 + ½ × 5 × 16 = 40 m.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 10 kg object moving at 12 m/s is brought to rest by a constant force acting opposite to its motion over a distance of 36 m. Calculate the acceleration, stopping time, and stopping force.",
    answer: "Using v² = u² + 2as: 0 = 12² + 2 × a × 36. Therefore, 72a = -144 and a = -2 m/s². Using v = u + at: 0 = 12 - 2t, so t = 6 seconds. Force = ma = 10 × (-2) = -20 N. The stopping force has a magnitude of 20 N.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "A 2 kg object moving at 6 m/s collides with a stationary 4 kg object. After collision, the first object moves backwards at 2 m/s. Calculate the velocity of the second object after collision using conservation of momentum.",
    answer: "Initial total momentum = (2 × 6) + (4 × 0) = 12 kg m/s. Final momentum of the first object = 2 × (-2) = -4 kg m/s. Let the final velocity of the second object be v. Using conservation of momentum: -4 + 4v = 12. Therefore, 4v = 16 and v = 4 m/s. The second object moves at 4 m/s in the original direction of the first object.",
},
{
    chapter: 6,
    difficulty: "hard",
    length: "long",
    question: "Explain how Newton's laws of motion and conservation of momentum together explain the motion of a rocket.",
    answer: "A rocket expels gases backwards at high speed. According to Newton's third law, the expelled gases exert an equal and opposite force on the rocket, pushing it forwards. According to conservation of momentum, the total momentum of the rocket and expelled gases remains constant when external forces are neglected. The gases gain backward momentum while the rocket gains forward momentum. This allows a rocket to move even in the vacuum of space.",
},

{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is work in science?",
    answer: "Work is said to be done when a force causes displacement of an object in the direction of the force.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of work?",
    answer: "Joule (J).",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "Define one joule of work.",
    answer: "One joule of work is done when a force of 1 N displaces an object by 1 m in the direction of the force.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is energy?",
    answer: "Energy is the capacity to do work.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is kinetic energy?",
    answer: "Kinetic energy is the energy possessed by an object due to its motion.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is potential energy?",
    answer: "Potential energy is the energy possessed by an object due to its position or configuration.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is power?",
    answer: "Power is the rate at which work is done.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of power?",
    answer: "Watt (W).",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is a simple machine?",
    answer: "A simple machine is a device that makes work easier by changing the magnitude or direction of an applied force.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "short",
    question: "What is the fulcrum of a lever?",
    answer: "The fulcrum is the fixed point about which a lever turns.",
},

{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "When is work said to be positive?",
    answer: "Work is positive when the force and displacement act in the same direction.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "When is work said to be negative?",
    answer: "Work is negative when the force acts opposite to the direction of displacement.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "When is work done by a force zero?",
    answer: "Work is zero when there is no displacement, no applied force, or when the force is perpendicular to the displacement.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "Write the formula for work done by a constant force along the direction of displacement.",
    answer: "W = F × s, where W is work, F is force and s is displacement.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "Write the formula for kinetic energy.",
    answer: "KE = ½mv², where m is the mass and v is the speed of the object.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "Write the formula for gravitational potential energy near Earth's surface.",
    answer: "PE = mgh, where m is mass, g is acceleration due to gravity and h is height.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "What is mechanical energy?",
    answer: "Mechanical energy is the sum of the kinetic energy and potential energy of an object.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "State the law of conservation of energy.",
    answer: "Energy can neither be created nor destroyed. It can only be transformed from one form into another.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "What is mechanical advantage?",
    answer: "Mechanical advantage is the ratio of the load to the effort applied to a machine. MA = Load / Effort.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "medium",
    question: "What is the function of a fixed pulley?",
    answer: "A fixed pulley changes the direction of the applied force, making it more convenient to lift a load.",
},

{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Explain the three possible types of work done by a force, with examples.",
    answer: "1. Positive work: Force and displacement are in the same direction, such as pushing a box forward. 2. Negative work: Force and displacement are in opposite directions, such as friction acting on a moving object. 3. Zero work: There is no displacement or the force is perpendicular to displacement, such as carrying a bag horizontally at a constant height.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between kinetic energy and potential energy.",
    answer: "Kinetic energy is the energy possessed by an object due to its motion, while potential energy is the energy possessed due to its position or configuration. A moving car has kinetic energy, whereas a book placed on a high shelf has gravitational potential energy.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Explain how the kinetic energy of an object depends on its mass and speed.",
    answer: "Kinetic energy is given by KE = ½mv². It is directly proportional to the mass of the object and to the square of its speed. Therefore, doubling the mass doubles the kinetic energy, while doubling the speed makes the kinetic energy four times greater.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Explain how gravitational potential energy depends on mass and height.",
    answer: "Gravitational potential energy is given by PE = mgh. Near Earth's surface, it is directly proportional to the mass of the object and its height above the chosen reference level. Increasing either the mass or height increases its potential energy.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Explain the energy changes that occur when an object falls freely from a height.",
    answer: "As an object falls, its height decreases and its gravitational potential energy decreases. At the same time, its speed increases, so its kinetic energy increases. In the absence of air resistance, the total mechanical energy remains constant.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "What is power? Explain its relationship with work and time.",
    answer: "Power measures how quickly work is done. It is calculated by dividing the work done by the time taken. Its formula is P = W/t, where P is power, W is work and t is time. Its SI unit is watt, equal to one joule per second.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "What are simple machines? Explain how they make tasks easier.",
    answer: "Simple machines are devices that make tasks easier by changing the magnitude or direction of an applied force. They can help us lift heavy loads, apply force more conveniently or perform work using a smaller effort over a longer distance. Examples include levers, pulleys and inclined planes.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Describe the three main parts of a lever.",
    answer: "A lever has three main parts: 1. Fulcrum: The fixed point around which the lever turns. 2. Load: The object or resistance that needs to be moved. 3. Effort: The force applied to move the load.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "What is an inclined plane? Give two examples and explain its purpose.",
    answer: "An inclined plane is a sloping surface used to move objects between different heights with less effort. It allows a load to be moved over a longer distance using a smaller force. Examples include ramps and sloping roads on hills.",
},
{
    chapter: 7,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between a fixed pulley and a movable pulley.",
    answer: "A fixed pulley is attached to a support and mainly changes the direction of the applied effort. Its mechanical advantage is 1 in an ideal situation. A movable pulley moves along with the load and can reduce the effort required to lift it.",
},

{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "How is work calculated when force acts at an angle to displacement?",
    answer: "W = Fs cos θ, where θ is the angle between force and displacement.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What happens to work done when the angle between force and displacement is 90°?",
    answer: "Work done is zero because cos 90° = 0.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the work-energy theorem?",
    answer: "The net work done on an object is equal to the change in its kinetic energy.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the SI unit of energy?",
    answer: "Joule (J).",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is one horsepower approximately equal to?",
    answer: "One horsepower is approximately equal to 746 watts.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the mechanical advantage of an ideal fixed pulley?",
    answer: "Its mechanical advantage is 1.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the mechanical advantage of an ideal inclined plane?",
    answer: "MA = Length of inclined plane / Vertical height.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the principle of a lever?",
    answer: "In an ideal lever, Effort × Effort arm = Load × Load arm.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "What is the efficiency of a machine?",
    answer: "Efficiency is the ratio of useful work output to work input, expressed as a percentage.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "short",
    question: "Can a machine create energy?",
    answer: "No. A machine can change the magnitude or direction of a force, but it cannot create energy.",
},

{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "A force of 20 N moves an object through 5 m in its direction. Calculate the work done.",
    answer: "W = F × s = 20 × 5 = 100 J.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "A person pushes a wall with a force of 100 N, but the wall does not move. How much work is done on the wall?",
    answer: "Work done is zero because the wall has no displacement. W = F × 0 = 0 J.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "Calculate the kinetic energy of a 2 kg object moving at 4 m/s.",
    answer: "KE = ½mv² = ½ × 2 × 4² = 16 J.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "A 5 kg object is raised to a height of 3 m. Calculate its potential energy using g = 10 m/s².",
    answer: "PE = mgh = 5 × 10 × 3 = 150 J.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "A machine performs 600 J of work in 10 seconds. Calculate its power.",
    answer: "P = W/t = 600/10 = 60 W.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "Why does a person carrying a bag horizontally at a constant height do no mechanical work on the bag?",
    answer: "The supporting force acts vertically upward, while the displacement is horizontal. Since the angle between them is 90°, the work done by the supporting force is zero.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "Why does a fixed pulley make lifting a load more convenient even though its mechanical advantage is 1?",
    answer: "A fixed pulley changes the direction of the applied force. It allows a person to pull downward to lift a load upward, making the task more convenient.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "Why does an inclined plane reduce the effort needed to raise a load?",
    answer: "An inclined plane allows the load to be raised over a longer distance. This reduces the force required, although the ideal work input remains equal to the gain in gravitational potential energy.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "What are the three classes of levers based on the positions of fulcrum, load and effort?",
    answer: "First-class levers have the fulcrum between load and effort. Second-class levers have the load between fulcrum and effort. Third-class levers have the effort between fulcrum and load.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "medium",
    question: "Why is the efficiency of a real machine usually less than 100%?",
    answer: "Some input energy is converted into unwanted forms, such as heat and sound, mainly due to friction. Therefore, useful output work is less than input work.",
},

{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "Explain the relationship between work done and kinetic energy using the work-energy theorem.",
    answer: "The work-energy theorem states that the net work done on an object equals the change in its kinetic energy. If positive net work is done, its kinetic energy increases. If negative net work is done, its kinetic energy decreases. Mathematically, W = KE(final) − KE(initial).",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "An object of mass 4 kg increases its speed from 2 m/s to 6 m/s. Calculate the net work done on it.",
    answer: "Using the work-energy theorem: W = ½m(v² − u²). Substituting the values, W = ½ × 4 × (6² − 2²) = 2 × (36 − 4) = 64 J. Therefore, the net work done is 64 J.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "A machine receives 500 J of energy and produces 400 J of useful work. Calculate its efficiency and explain what happens to the remaining energy.",
    answer: "Efficiency = (Useful output work / Input work) × 100 = (400/500) × 100 = 80%. The remaining 100 J is transferred into other forms, such as heat or sound, due to factors like friction.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "Explain the conservation of mechanical energy using a freely falling object.",
    answer: "At the highest point, an object has maximum gravitational potential energy and minimum kinetic energy. As it falls, potential energy decreases while kinetic energy increases. Just before reaching the ground, its kinetic energy is maximum. If air resistance is neglected, the total mechanical energy remains constant throughout the motion.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "A 10 kg object is lifted vertically through 2 m in 4 seconds. Calculate the work done and the average power developed. Take g = 10 m/s².",
    answer: "Work done = mgh = 10 × 10 × 2 = 200 J. Average power = Work / Time = 200/4 = 50 W. Therefore, the work done is 200 J and the average power is 50 W.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "Explain the relationship between mechanical advantage, effort and load. What does a mechanical advantage greater than 1 indicate?",
    answer: "Mechanical advantage is calculated as MA = Load / Effort. It compares the load a machine can move with the effort applied. If MA is greater than 1, the machine produces a larger output force than the input effort. However, the effort generally acts over a greater distance.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "A load of 300 N is lifted using an ideal fixed pulley. What effort is required? Explain why.",
    answer: "For an ideal fixed pulley, mechanical advantage = 1. Therefore, MA = Load / Effort = 1. Effort = Load = 300 N. The pulley changes the direction of the applied force but does not multiply it.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "An inclined plane is 5 m long and has a vertical height of 1 m. Calculate its ideal mechanical advantage. If the load is 200 N, find the effort required.",
    answer: "Ideal MA = Length / Height = 5/1 = 5. Since MA = Load / Effort, Effort = 200/5 = 40 N. Therefore, the ideal mechanical advantage is 5 and the required effort is 40 N.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "Explain the three classes of levers and give one example of each.",
    answer: "1. First-class lever: The fulcrum lies between the load and effort. Example: seesaw. 2. Second-class lever: The load lies between the fulcrum and effort. Example: wheelbarrow. 3. Third-class lever: The effort lies between the fulcrum and load. Example: human forearm when lifting an object.",
},
{
    chapter: 7,
    difficulty: "medium",
    length: "long",
    question: "Why can no real machine be 100% efficient? Explain the role of friction and energy conservation.",
    answer: "In a real machine, friction between moving parts converts some mechanical energy into heat and sometimes sound. As a result, useful output work is always less than the total input work. Energy is not destroyed; it is transferred into less useful forms. Therefore, the efficiency of a real machine is generally below 100%.",
},

{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "If the speed of an object becomes three times its original value, how does its kinetic energy change?",
    answer: "Its kinetic energy becomes 9 times the original value because kinetic energy is proportional to the square of speed.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "Can work be negative even when an object is moving?",
    answer: "Yes. Work is negative when the force acts opposite to the displacement, such as friction acting on a moving object.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "What is the relationship between the work done by the net force and the change in kinetic energy?",
    answer: "Net work done = Final kinetic energy − Initial kinetic energy.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "If the mass and speed of an object are both doubled, how does its kinetic energy change?",
    answer: "It becomes 8 times the original kinetic energy because KE is proportional to mv².",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "Why does a machine with a high mechanical advantage not necessarily have high efficiency?",
    answer: "Mechanical advantage compares load with effort, while efficiency compares useful output work with input work. They measure different properties.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "What happens to gravitational potential energy if the height of an object is doubled?",
    answer: "Its gravitational potential energy doubles, provided its mass and the value of g remain constant.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "Why is the work done by centripetal force zero in uniform circular motion?",
    answer: "Centripetal force is perpendicular to the instantaneous displacement, so it does no work.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "What is the relationship between one watt and one joule?",
    answer: "One watt is equal to one joule of work done per second.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "What happens to the efficiency of an ideal machine?",
    answer: "Its efficiency is 100% because its useful output work equals its input work.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "short",
    question: "Why does a third-class lever generally have a mechanical advantage less than 1?",
    answer: "The effort arm is shorter than the load arm, so a greater effort is required than the load.",
},

{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A 2 kg object moving at 5 m/s is brought to rest. Calculate the work done by the stopping force.",
    answer: "Initial KE = ½ × 2 × 5² = 25 J. Final KE = 0 J. Net work = 0 − 25 = −25 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A machine lifts a load of 600 N using an effort of 150 N. Calculate its mechanical advantage.",
    answer: "MA = Load / Effort = 600/150 = 4.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A machine receives 800 J of input work and has an efficiency of 75%. Calculate its useful output work.",
    answer: "Useful output work = 75/100 × 800 = 600 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A 4 kg object is lifted through a height of 5 m. Calculate its gain in potential energy using g = 10 m/s².",
    answer: "PE = mgh = 4 × 10 × 5 = 200 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A motor performs 2400 J of work in 30 seconds. Another motor performs the same work in 20 seconds. Compare their powers.",
    answer: "First motor: P = 2400/30 = 80 W. Second motor: P = 2400/20 = 120 W. The second motor is 1.5 times as powerful.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A lever has an effort arm of 80 cm and a load arm of 20 cm. Calculate its ideal mechanical advantage.",
    answer: "Ideal MA = Effort arm / Load arm = 80/20 = 4.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "An object has 500 J of potential energy and 200 J of kinetic energy. Find its total mechanical energy.",
    answer: "Mechanical energy = PE + KE = 500 + 200 = 700 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A 1 kg object falls from a height of 20 m. Assuming no air resistance, calculate its speed just before reaching the ground. Take g = 10 m/s².",
    answer: "Using conservation of energy, mgh = ½mv². Therefore, v² = 2gh = 2 × 10 × 20 = 400. Hence, v = 20 m/s.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A machine has a mechanical advantage of 5 and lifts a load of 1000 N. Calculate the effort required.",
    answer: "MA = Load / Effort. Therefore, Effort = 1000/5 = 200 N.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "medium",
    question: "A machine takes 1000 J of input work and produces 700 J of useful output work. How much energy is transferred into other forms?",
    answer: "Energy transferred into other forms = Input work − Useful output work = 1000 − 700 = 300 J.",
},

{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A 2 kg object is initially at rest. A net force does 100 J of work on it. Calculate its final speed using the work-energy theorem.",
    answer: "Initial kinetic energy = 0 J. According to the work-energy theorem, net work = change in kinetic energy. Therefore, 100 = ½ × 2 × v². Thus, v² = 100 and v = 10 m/s.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A 5 kg object moves at 4 m/s. Calculate the work required to increase its speed to 8 m/s.",
    answer: "Initial KE = ½ × 5 × 4² = 40 J. Final KE = ½ × 5 × 8² = 160 J. Work required = Change in KE = 160 − 40 = 120 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A machine lifts a load of 500 N through 2 m when an effort of 250 N moves through 5 m. Calculate its mechanical advantage, velocity ratio and efficiency.",
    answer: "Mechanical advantage = Load/Effort = 500/250 = 2. Velocity ratio = Distance moved by effort / Distance moved by load = 5/2 = 2.5. Efficiency = (MA/VR) × 100 = (2/2.5) × 100 = 80%.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A 3 kg object is dropped from a height of 15 m. Calculate its potential energy at the starting point and its kinetic energy just before reaching the ground. Take g = 10 m/s² and neglect air resistance.",
    answer: "Initial potential energy = mgh = 3 × 10 × 15 = 450 J. Initially, its kinetic energy is zero. By conservation of mechanical energy, just before reaching the ground, its kinetic energy becomes 450 J and its potential energy becomes approximately zero.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A lever has a load arm of 30 cm and an effort arm of 90 cm. If a load of 600 N is lifted, calculate the ideal effort required and explain the result.",
    answer: "For an ideal lever, Effort × Effort arm = Load × Load arm. Therefore, Effort × 90 = 600 × 30. Effort = 18000/90 = 200 N. The effort is smaller than the load because the effort arm is three times as long as the load arm.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A motor lifts a 200 kg load through 10 m in 20 seconds. Calculate the work done and power developed. Take g = 10 m/s².",
    answer: "Work done = mgh = 200 × 10 × 10 = 20000 J. Power = Work/Time = 20000/20 = 1000 W. Therefore, the motor develops 1000 W or 1 kW of power.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "An inclined plane is 8 m long and 2 m high. A load of 400 N is moved up it using an effort of 150 N. Calculate its mechanical advantage, velocity ratio and efficiency.",
    answer: "Mechanical advantage = Load/Effort = 400/150 ≈ 2.67. Velocity ratio = Length/Height = 8/2 = 4. Efficiency = (MA/VR) × 100 = (2.67/4) × 100 ≈ 66.7%.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A moving object has a kinetic energy of 200 J. If its mass is increased to four times its original value while its speed is reduced to half, find its new kinetic energy.",
    answer: "Kinetic energy is proportional to mv². New KE / Original KE = 4 × (1/2)² = 4 × 1/4 = 1. Therefore, the new kinetic energy remains 200 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "A machine has a mechanical advantage of 4 and a velocity ratio of 5. Calculate its efficiency. If the input work is 1000 J, calculate its useful output work.",
    answer: "Efficiency = (MA/VR) × 100 = (4/5) × 100 = 80%. Useful output work = 80/100 × 1000 = 800 J.",
},
{
    chapter: 7,
    difficulty: "hard",
    length: "long",
    question: "Explain how energy is conserved when a pendulum swings from one extreme position to the other, assuming air resistance and friction are negligible.",
    answer: "At either extreme position, the pendulum bob has maximum potential energy and momentarily zero kinetic energy. As it moves towards the mean position, potential energy changes into kinetic energy. At the mean position, kinetic energy is maximum and potential energy is minimum. As it moves towards the opposite extreme, kinetic energy changes back into potential energy. The total mechanical energy remains constant.",
},

{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "What are atoms?",
    answer: "Atoms are the tiny building blocks of matter.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "Who proposed the idea of parmanus?",
    answer: "Acharya Kanada.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "What does the Greek word 'atomos' mean?",
    answer: "Indivisible.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "Who proposed the atomic theory in 1808?",
    answer: "John Dalton.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "Who discovered the electron?",
    answer: "J. J. Thomson.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "What is the charge of an electron?",
    answer: "Negative (−1).",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "Who proposed the nuclear model of the atom?",
    answer: "Ernest Rutherford.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "What is the central part of an atom called?",
    answer: "The nucleus.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "Who discovered the neutron?",
    answer: "James Chadwick.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "short",
    question: "What is the charge of a neutron?",
    answer: "Zero; it is electrically neutral.",
},

{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What are the three main subatomic particles?",
    answer: "The three main subatomic particles are electrons, protons and neutrons.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "Where are protons and neutrons located in an atom?",
    answer: "Protons and neutrons are located inside the nucleus of an atom.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What is Thomson's plum pudding model?",
    answer: "Thomson proposed that an atom is a sphere of positive charge with negatively charged electrons embedded throughout it.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What did Rutherford's gold foil experiment reveal?",
    answer: "It revealed that most of an atom is empty space and that its positive charge is concentrated in a tiny central nucleus.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "Why is an atom electrically neutral?",
    answer: "An atom is neutral because it has equal numbers of positively charged protons and negatively charged electrons.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What are the shells in Bohr's atomic model?",
    answer: "Shells are fixed energy levels around the nucleus in which electrons are arranged. They are represented by K, L, M, N and so on.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What is atomic number?",
    answer: "Atomic number is the number of protons present in the nucleus of an atom. It is represented by Z.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What is mass number?",
    answer: "Mass number is the total number of protons and neutrons present in the nucleus of an atom. It is represented by A.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What is electronic configuration?",
    answer: "Electronic configuration is the distribution of electrons among the different shells of an atom.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "medium",
    question: "What are valence electrons?",
    answer: "Valence electrons are the electrons present in the outermost shell of an atom.",
},

{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Describe Dalton's atomic theory in brief.",
    answer: "John Dalton proposed in 1808 that all matter is made up of tiny particles called atoms. He considered atoms to be indivisible and the fundamental building blocks of matter. His theory was an important starting point for the scientific study of atomic structure.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Explain Thomson's model of the atom with an example.",
    answer: "Thomson proposed that an atom is a sphere of positive charge with negatively charged electrons embedded throughout it. The positive and negative charges balance each other, making the atom neutral. This model is called the plum pudding model and can also be compared to seeds embedded in a watermelon.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "State the main observations of Rutherford's gold foil experiment.",
    answer: "1. Most alpha particles passed straight through the gold foil. 2. Some alpha particles were deflected from their paths. 3. A very few particles bounced back. These observations showed that most of an atom is empty space and that its positive charge and most of its mass are concentrated in a tiny nucleus.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Explain the main features of Rutherford's atomic model.",
    answer: "According to Rutherford's model, an atom has a tiny, dense and positively charged nucleus at its centre. Most of the atom is empty space. Electrons revolve around the nucleus, somewhat like planets revolving around the Sun. The nucleus contains most of the atom's mass.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "What were the main limitations of Rutherford's atomic model?",
    answer: "Rutherford's model could not explain the stability of atoms. According to classical physics, moving electrons should continuously lose energy and eventually spiral into the nucleus. However, atoms are stable. This limitation led scientists to develop better atomic models.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Explain the main points of Bohr's atomic model.",
    answer: "1. Electrons move around the nucleus in fixed circular paths called shells or energy levels. 2. These shells are represented by K, L, M, N and so on. 3. Electrons do not lose energy while moving in an allowed shell. 4. Electrons can move between shells by absorbing or releasing a fixed amount of energy.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between protons, neutrons and electrons.",
    answer: "Protons have a positive charge (+1) and are present in the nucleus. Neutrons have no charge (0) and are also present in the nucleus. Electrons have a negative charge (−1) and move around the nucleus. Protons and neutrons contribute almost all the mass of an atom.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Explain the relationship between atomic number, mass number, protons and neutrons.",
    answer: "Atomic number (Z) is equal to the number of protons in an atom. In a neutral atom, it is also equal to the number of electrons. Mass number (A) is the sum of protons and neutrons. Therefore, Number of neutrons = Mass number − Atomic number.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "Explain how electrons are distributed among shells according to the Bohr-Bury rules.",
    answer: "Electrons occupy shells starting from the one closest to the nucleus. The maximum capacity of a shell is given by 2n², where n is its shell number. Thus, the K-shell can hold 2 electrons, the L-shell 8 and the M-shell 18. The outermost shell can contain a maximum of 8 electrons.",
},
{
    chapter: 8,
    difficulty: "easy",
    length: "long",
    question: "What is valency? Explain how it is related to the outermost shell of an atom.",
    answer: "Valency is the combining capacity of an atom. It is related to the number of electrons an atom gains, loses or shares to achieve a stable electronic configuration. Atoms with a complete outermost shell are generally stable, while others tend to gain, lose or share electrons to become stable.",
},

{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What are nucleons?",
    answer: "Protons and neutrons present in the nucleus are collectively called nucleons.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "Why is the nucleus positively charged?",
    answer: "Because it contains positively charged protons and electrically neutral neutrons.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What is the maximum number of electrons in the K-shell?",
    answer: "2 electrons.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What is the maximum number of electrons in the L-shell?",
    answer: "8 electrons.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What are isotopes?",
    answer: "Isotopes are atoms of the same element having the same atomic number but different mass numbers.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What are isobars?",
    answer: "Isobars are atoms of different elements having the same mass number but different atomic numbers.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What is the charge of an atomic nucleus?",
    answer: "The nucleus has a positive charge due to its protons.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What is the valency of an atom with a completely filled outermost shell?",
    answer: "Its valency is generally zero.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "What is the formula for calculating the number of neutrons?",
    answer: "Number of neutrons = Mass number − Atomic number.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "short",
    question: "Why is the average atomic mass of an element often not a whole number?",
    answer: "Because it is calculated using the relative abundances and masses of its naturally occurring isotopes.",
},

{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "An atom has an atomic number of 11 and a mass number of 23. Find its number of protons, electrons and neutrons.",
    answer: "Protons = 11. Electrons = 11 because the atom is neutral. Neutrons = 23 − 11 = 12.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "Write the electronic configuration of an atom having 17 electrons.",
    answer: "Its electronic configuration is 2, 8, 7.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "An atom has the electronic configuration 2, 8, 1. What is its valency, and why?",
    answer: "Its valency is 1 because it can lose one electron to achieve a stable outermost shell.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "Why did Rutherford conclude that most of an atom is empty space?",
    answer: "Most alpha particles passed straight through the gold foil without being deflected, suggesting that most of the atom contains empty space.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "Why did a very small number of alpha particles bounce back in Rutherford's experiment?",
    answer: "They came very close to the tiny, dense, positively charged nucleus and experienced strong repulsion.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "How are isotopes of an element similar and different?",
    answer: "They have the same number of protons and the same atomic number, but different numbers of neutrons and different mass numbers.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "How are isobars different from isotopes?",
    answer: "Isotopes belong to the same element and have different mass numbers. Isobars belong to different elements and have the same mass number.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "An atom has 8 protons, 8 electrons and 10 neutrons. Find its atomic number and mass number.",
    answer: "Atomic number = Number of protons = 8. Mass number = Protons + Neutrons = 8 + 10 = 18.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "Why are electrons considered to contribute very little to the mass of an atom?",
    answer: "An electron has a much smaller mass than a proton or neutron. Therefore, almost the entire mass of an atom is concentrated in its nucleus.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "medium",
    question: "Why did scientists develop new atomic models instead of continuing to use Dalton's model?",
    answer: "New experiments revealed that atoms contain smaller particles and have an internal structure. Scientists modified atomic models to explain the new experimental evidence.",
},

{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "An atom has a mass number of 35 and an atomic number of 17. Calculate its number of protons, electrons and neutrons. Also write its electronic configuration.",
    answer: "Number of protons = Atomic number = 17. Number of electrons = 17 because the atom is neutral. Number of neutrons = Mass number − Atomic number = 35 − 17 = 18. Its electronic configuration is 2, 8, 7.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Explain why isotopes have similar chemical properties but different mass numbers.",
    answer: "Isotopes have the same atomic number and therefore the same number of electrons in neutral atoms. Their electronic configurations are identical, so they generally show similar chemical properties. However, they have different numbers of neutrons, resulting in different mass numbers.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Explain the differences between Dalton's, Thomson's and Rutherford's atomic models.",
    answer: "Dalton considered atoms indivisible solid particles. Thomson proposed that atoms are positively charged spheres with electrons embedded in them. Rutherford proposed that an atom has a tiny, dense, positively charged nucleus surrounded by electrons, with most of the atom being empty space.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "An element has two isotopes: one has a mass of 10 u and an abundance of 20%, while the other has a mass of 11 u and an abundance of 80%. Calculate its average atomic mass.",
    answer: "Average atomic mass = (10 × 20/100) + (11 × 80/100) = 2 + 8.8 = 10.8 u.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Explain the relationship between the electronic configuration and valency of an atom using sodium and chlorine as examples.",
    answer: "Sodium has the electronic configuration 2, 8, 1. It can lose one electron to achieve a stable configuration, so its valency is 1. Chlorine has the configuration 2, 8, 7. It can gain one electron to complete its outermost shell, so its valency is also 1.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Why could Rutherford's atomic model not explain the stability of an atom? How did Bohr improve this model?",
    answer: "According to classical physics, revolving electrons should continuously lose energy and eventually fall into the nucleus. This would make atoms unstable. Bohr improved the model by proposing that electrons occupy certain fixed energy levels in which they do not lose energy. They absorb or release energy only when moving between these levels.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Two atoms have atomic numbers 12 and 12, but mass numbers 24 and 26. Explain their relationship and calculate the number of neutrons in each.",
    answer: "They are isotopes because they have the same atomic number but different mass numbers. For the first atom, neutrons = 24 − 12 = 12. For the second atom, neutrons = 26 − 12 = 14.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Two atoms have mass numbers 40 and 40, but atomic numbers 18 and 20. Explain their relationship and find their respective numbers of neutrons.",
    answer: "They are isobars because they have the same mass number but different atomic numbers. For the first atom, neutrons = 40 − 18 = 22. For the second atom, neutrons = 40 − 20 = 20.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "Explain how the discovery of the neutron helped scientists understand the mass of an atom.",
    answer: "Before the discovery of the neutron, scientists could not fully explain why some atoms had much greater masses than their number of protons suggested. James Chadwick discovered the neutron in 1932. Since neutrons have nearly the same mass as protons but no electrical charge, their presence in the nucleus explained the additional mass of atoms.",
},
{
    chapter: 8,
    difficulty: "medium",
    length: "long",
    question: "An atom has 13 protons and 14 neutrons. Determine its atomic number, mass number, number of electrons in a neutral atom and electronic configuration. Also find its valency.",
    answer: "Atomic number = 13. Mass number = 13 + 14 = 27. Number of electrons = 13. Electronic configuration = 2, 8, 3. It has 3 valence electrons and generally has a valency of 3 because it can lose these electrons to achieve a stable configuration.",
},

{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "Why did Rutherford's gold foil experiment disprove Thomson's atomic model?",
    answer: "The large deflections and occasional backward scattering of alpha particles could not be explained by Thomson's uniformly distributed positive charge model.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "Why is an atom electrically neutral even though it contains charged particles?",
    answer: "The total positive charge of protons equals the total negative charge of electrons, so they cancel each other.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "What was the major improvement in Bohr's model over Rutherford's model?",
    answer: "Bohr proposed fixed energy levels in which electrons can move without continuously losing energy.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "Why do isotopes have the same atomic number?",
    answer: "Because they belong to the same element and therefore contain the same number of protons.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "An atom has 15 protons and 16 neutrons. What is its mass number?",
    answer: "Mass number = 15 + 16 = 31.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "What happens when an electron moves from a higher energy level to a lower energy level?",
    answer: "It releases energy.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "Why does the atomic number uniquely identify an element?",
    answer: "Every element has a unique number of protons in its nucleus, and this number is its atomic number.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "What is the maximum number of electrons that can occupy the third shell according to the 2n² rule?",
    answer: "2 × 3² = 18 electrons.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "Why are atoms with completely filled outermost shells generally unreactive?",
    answer: "Their outermost shells already have stable electronic configurations, so they have little tendency to gain, lose or share electrons.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "short",
    question: "How does the modern atomic model differ from Bohr's model?",
    answer: "The modern model describes regions of probability where electrons are likely to be found rather than fixed circular paths.",
},

{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An element has two isotopes with mass numbers 35 and 37. If their abundances are 75% and 25%, respectively, calculate its average atomic mass.",
    answer: "Average atomic mass = (35 × 75/100) + (37 × 25/100) = 26.25 + 9.25 = 35.5 u.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An atom has a mass number of 40 and contains 20 neutrons. Find its atomic number, number of protons and electronic configuration.",
    answer: "Atomic number = 40 − 20 = 20. Protons = 20. Electrons = 20 for a neutral atom. Electronic configuration = 2, 8, 8, 2.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An atom has the electronic configuration 2, 8, 7. Explain how it can achieve a stable electronic configuration and state its valency.",
    answer: "It can gain one electron to complete its outermost shell with 8 electrons. Its valency is 1.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "Two atoms have the same number of protons but different numbers of neutrons. What can you conclude about them?",
    answer: "They are isotopes of the same element because they have the same atomic number but different mass numbers.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An atom has 3 electrons in its outermost shell. What is its likely valency? Explain.",
    answer: "Its likely valency is 3 because it can lose 3 electrons to achieve a stable electronic configuration.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "Arrange Dalton's, Thomson's, Rutherford's, Bohr's and the modern atomic models in chronological order.",
    answer: "Dalton's model → Thomson's model → Rutherford's model → Bohr's model → Modern atomic model.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An element has atomic number 16 and mass number 32. Determine its protons, neutrons, electrons, electronic configuration and valency.",
    answer: "Protons = 16. Neutrons = 32 − 16 = 16. Electrons = 16. Electronic configuration = 2, 8, 6. It has a valency of 2 because it can gain 2 electrons to complete its outermost shell.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "Why does changing the number of neutrons not change the identity of an element?",
    answer: "The identity of an element is determined by its atomic number, which depends on the number of protons. Changing the number of neutrons changes the mass number but not the element.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An atom has an electronic configuration of 2, 8, 8. Explain why its valency is zero.",
    answer: "Its outermost shell is completely filled with 8 electrons. It is already stable and generally does not gain, lose or share electrons.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "medium",
    question: "An element has two isotopes of masses 10 u and 11 u. Its average atomic mass is 10.2 u. Calculate the percentage abundance of each isotope.",
    answer: "Let the abundance of the 10 u isotope be x%. Then 10x/100 + 11(100 − x)/100 = 10.2. Solving gives x = 80. Therefore, the abundances are 80% and 20%, respectively.",
},

{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "Explain how Rutherford's gold foil experiment led to the discovery of the atomic nucleus. Include the significance of the three major observations.",
    answer: "Rutherford directed alpha particles towards a thin gold foil. Most particles passed straight through, showing that most of the atom is empty space. Some particles were deflected, showing that positive charge is concentrated in a small region. A very few bounced back, indicating that this region is extremely dense. Rutherford concluded that atoms contain a tiny, dense, positively charged nucleus at their centre.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "An element has three isotopes with mass numbers 24, 25 and 26, having abundances of 79%, 10% and 11%, respectively. Calculate its average atomic mass.",
    answer: "Average atomic mass = (24 × 79/100) + (25 × 10/100) + (26 × 11/100) = 18.96 + 2.5 + 2.86 = 24.32 u.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "An atom has a mass number of 56 and an electronic configuration of 2, 8, 8, 2. Calculate its atomic number, number of protons, electrons and neutrons. Also determine its valency.",
    answer: "Total electrons = 2 + 8 + 8 + 2 = 20. For a neutral atom, atomic number = protons = electrons = 20. Neutrons = 56 − 20 = 36. Since it has 2 electrons in its outermost shell, its valency is 2.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "Compare Rutherford's, Bohr's and the modern atomic models in terms of electron arrangement and their explanations of atomic structure.",
    answer: "Rutherford proposed that electrons revolve around a small, positively charged nucleus, but his model could not explain atomic stability. Bohr proposed that electrons occupy fixed energy levels and do not continuously lose energy while in these levels. The modern atomic model describes electrons in terms of probability regions called orbitals rather than definite circular paths. Each model improved the scientific understanding of atomic structure.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "An element has two isotopes. The first has a mass number of 20 and an abundance of 90%, while the second has a mass number of 22 and an abundance of 10%. If its atomic number is 10, calculate the average atomic mass and the number of neutrons in each isotope.",
    answer: "Average atomic mass = (20 × 90/100) + (22 × 10/100) = 18 + 2.2 = 20.2 u. Neutrons in the first isotope = 20 − 10 = 10. Neutrons in the second isotope = 22 − 10 = 12.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "Explain how the electronic configuration of an atom helps determine its valency. Use the configurations 2, 1; 2, 6; and 2, 8 as examples.",
    answer: "Valency is the combining capacity of an atom and depends on how many electrons it gains, loses or shares to achieve a stable outermost shell. An atom with configuration 2, 1 can lose one electron, so its valency is 1. An atom with configuration 2, 6 can gain or share two electrons, so its valency is 2. An atom with configuration 2, 8 already has a complete outermost shell, so its valency is 0.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "An element has atomic number 17. Calculate its number of electrons in a neutral atom, write its electronic configuration, identify its valence electrons and determine its valency. Explain your reasoning.",
    answer: "A neutral atom has 17 electrons because its number of electrons equals its number of protons. Its electronic configuration is 2, 8, 7. It has 7 valence electrons. It needs one more electron to complete its outermost shell, so its valency is 1.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "Two atoms are represented as ¹⁴₆X and ¹⁴₇Y. Determine their protons, neutrons and electrons, and explain why they are classified as isobars.",
    answer: "For X: Protons = 6, electrons = 6 and neutrons = 14 − 6 = 8. For Y: Protons = 7, electrons = 7 and neutrons = 14 − 7 = 7. They are isobars because they have the same mass number (14) but different atomic numbers.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "A neutral atom contains 15 protons and 16 neutrons. Another neutral atom contains 15 protons and 18 neutrons. Calculate their mass numbers and explain why they have similar chemical properties.",
    answer: "First atom: Mass number = 15 + 16 = 31. Second atom: Mass number = 15 + 18 = 33. They are isotopes of the same element because both have 15 protons. Their neutral atoms have identical electronic configurations, so they generally have similar chemical properties.",
},
{
    chapter: 8,
    difficulty: "hard",
    length: "long",
    question: "Explain why atomic models changed over time, using the contributions of Dalton, Thomson, Rutherford and Bohr to illustrate how scientific knowledge develops.",
    answer: "Dalton described atoms as indivisible particles. The discovery of electrons showed that atoms contain smaller particles, leading Thomson to propose his model of embedded electrons. Rutherford's gold foil experiment revealed a tiny, dense nucleus and showed that most of an atom is empty space. However, his model could not explain atomic stability. Bohr then proposed fixed energy levels for electrons. These developments show that scientific models are revised when new experimental evidence becomes available.",
},

{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is the law of conservation of mass?",
    answer: "Mass can neither be created nor destroyed during a chemical reaction.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "Who proposed the law of conservation of mass?",
    answer: "Antoine Lavoisier.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is the law of constant proportions?",
    answer: "A pure chemical compound always contains the same elements combined in a fixed proportion by mass.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "Who proposed the law of constant proportions?",
    answer: "Joseph Proust.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is a chemical compound?",
    answer: "A pure substance formed when two or more elements combine chemically in a fixed proportion.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is a chemical bond?",
    answer: "A force of attraction that holds atoms or ions together in a substance.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is a covalent bond?",
    answer: "A chemical bond formed by sharing electrons between atoms.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is an ionic bond?",
    answer: "A chemical bond formed due to electrostatic attraction between oppositely charged ions.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is a chemical formula?",
    answer: "A symbolic representation showing the elements present in a substance and their relative numbers.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "short",
    question: "What is valency?",
    answer: "Valency is the combining capacity of an atom or ion.",
},

{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "Why is mass conserved during a chemical reaction?",
    answer: "Atoms are rearranged during a chemical reaction, but they are neither created nor destroyed. Therefore, the total mass remains unchanged.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What does the law of constant proportions tell us about water?",
    answer: "Water always contains hydrogen and oxygen in a fixed mass ratio of 1:8, regardless of its source.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "State one important idea of Dalton's atomic theory.",
    answer: "All matter is made up of tiny particles called atoms.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "How is a covalent bond formed?",
    answer: "A covalent bond is formed when two atoms share one or more pairs of electrons to achieve a more stable electronic configuration.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "How is an ionic bond formed?",
    answer: "An ionic bond forms when electrons are transferred from one atom to another, producing oppositely charged ions that attract each other.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between a molecule and an ion?",
    answer: "A molecule is a group of atoms chemically bonded together and is electrically neutral. An ion is an atom or group of atoms carrying a net electric charge.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What information does the chemical formula H₂O provide?",
    answer: "It shows that one molecule of water contains two hydrogen atoms and one oxygen atom.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What is a polyatomic ion? Give one example.",
    answer: "A polyatomic ion is a group of two or more atoms carrying an overall charge. Examples include sulphate (SO₄²⁻) and ammonium (NH₄⁺).",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What is molecular mass?",
    answer: "Molecular mass is the sum of the atomic masses of all the atoms present in one molecule.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "medium",
    question: "What is formula unit mass?",
    answer: "Formula unit mass is the sum of the atomic masses of all atoms represented in the formula unit of an ionic compound.",
},

{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Explain the law of conservation of mass with an example.",
    answer: "The law of conservation of mass states that mass can neither be created nor destroyed during a chemical reaction. For example, when hydrogen and oxygen react to form water, the total mass of the reactants is equal to the total mass of the products, provided the reaction takes place in a closed system.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Explain the law of constant proportions with the example of water.",
    answer: "The law of constant proportions states that a pure chemical compound always contains the same elements in a fixed proportion by mass. Water always contains hydrogen and oxygen in the mass ratio 1:8. This ratio remains the same whether the water comes from rain, rivers or laboratories.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "State the main ideas of Dalton's atomic theory.",
    answer: "1. All matter is made up of tiny particles called atoms. 2. Atoms of the same element have the same chemical properties. 3. Atoms of different elements have different properties. 4. Atoms combine in simple whole-number ratios to form compounds. 5. Atoms are rearranged during chemical reactions.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between covalent and ionic bonding.",
    answer: "In covalent bonding, atoms share one or more pairs of electrons. In ionic bonding, electrons are transferred from one atom to another, forming positive and negative ions. Covalent bonding is found in substances such as water, while ionic bonding is found in compounds such as sodium chloride.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Explain how sodium chloride is formed through ionic bonding.",
    answer: "A sodium atom loses one electron and becomes a positively charged sodium ion (Na⁺). A chlorine atom gains that electron and becomes a negatively charged chloride ion (Cl⁻). The electrostatic attraction between these oppositely charged ions forms ionic sodium chloride.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Explain the formation of a covalent bond using a hydrogen molecule as an example.",
    answer: "Each hydrogen atom has one electron and needs one more electron to achieve a stable configuration. Two hydrogen atoms share their electrons with each other, forming one shared pair. This shared pair forms a single covalent bond, represented as H–H or H₂.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "What are cations and anions? Explain how they are formed.",
    answer: "Cations are positively charged ions formed when atoms lose electrons. Anions are negatively charged ions formed when atoms gain electrons. For example, sodium loses one electron to form Na⁺, while chlorine gains one electron to form Cl⁻.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Explain the steps involved in writing a chemical formula using valencies.",
    answer: "First, write the symbols of the elements or ions. Next, write their valencies or charge magnitudes. Interchange the valencies and write them as subscripts. Finally, simplify the subscripts to the smallest whole-number ratio, if possible. The resulting formula must be electrically neutral.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Differentiate between molecular mass and formula unit mass with examples.",
    answer: "Molecular mass is the sum of atomic masses of all atoms in a molecule. For example, the molecular mass of water (H₂O) is 2 × 1 + 16 = 18 u. Formula unit mass is used for ionic compounds, which are represented by formula units rather than individual molecules. For example, the formula unit mass of NaCl is 23 + 35.5 = 58.5 u.",
},
{
    chapter: 9,
    difficulty: "easy",
    length: "long",
    question: "Why are chemical formulae important in chemistry?",
    answer: "Chemical formulae provide a short and standard way to represent substances. They identify the elements present and show the number or simplest ratio of their atoms or ions. They help scientists communicate chemical information and perform calculations involving substances.",
},

{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is a single covalent bond?",
    answer: "A covalent bond formed by sharing one pair of electrons.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "How many pairs of electrons are shared in a double covalent bond?",
    answer: "Two pairs of electrons.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is a diatomic molecule?",
    answer: "A molecule containing two atoms.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is the chemical name of CO₂?",
    answer: "Carbon dioxide.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "Why are ionic compounds generally hard solids?",
    answer: "Because strong electrostatic forces hold their oppositely charged ions together in a crystal lattice.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "Why do ionic compounds conduct electricity when molten?",
    answer: "Their ions become free to move and carry electric charge.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "Why do solid ionic compounds generally not conduct electricity?",
    answer: "Their ions are fixed in position and cannot move freely.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is the chemical formula of calcium chloride?",
    answer: "CaCl₂.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is the chemical formula of magnesium oxide?",
    answer: "MgO.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "short",
    question: "What is the approximate atomic mass of oxygen?",
    answer: "16 u.",
},

{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Explain why a water molecule contains two hydrogen atoms and one oxygen atom.",
    answer: "Oxygen has a valency of 2, while hydrogen has a valency of 1. Therefore, two hydrogen atoms combine with one oxygen atom to form H₂O.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Why do atoms form chemical bonds?",
    answer: "Atoms combine to achieve a more stable electronic configuration, often by completing their outermost shell through sharing or transfer of electrons.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "How does an oxygen molecule form a double covalent bond?",
    answer: "Each oxygen atom shares two electrons with the other oxygen atom. This creates two shared pairs of electrons, forming a double covalent bond represented as O=O.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Why do ionic compounds usually have high melting points?",
    answer: "Strong electrostatic attractions hold the positive and negative ions together. A large amount of energy is needed to overcome these forces.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Why do many covalent compounds have relatively low melting and boiling points?",
    answer: "Many covalent substances consist of separate molecules with relatively weak forces between them. Less energy is generally needed to separate these molecules.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Why does a salt solution conduct electricity while a sugar solution generally does not?",
    answer: "Salt separates into mobile ions when dissolved in water, allowing electric current to flow. Sugar dissolves as neutral molecules and does not produce ions in the same way.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Write the chemical formula of aluminium oxide using the valencies of aluminium and oxygen.",
    answer: "Aluminium has valency 3 and oxygen has valency 2. Interchanging the valencies gives Al₂O₃.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Why are brackets used in the formula Ca(OH)₂?",
    answer: "The hydroxide ion (OH⁻) is a polyatomic ion. The brackets show that two complete hydroxide ions are present in the formula.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Calculate the molecular mass of carbon dioxide (CO₂). Take C = 12 u and O = 16 u.",
    answer: "Molecular mass = 12 + (2 × 16) = 44 u.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "medium",
    question: "Calculate the formula unit mass of sodium chloride (NaCl). Take Na = 23 u and Cl = 35.5 u.",
    answer: "Formula unit mass = 23 + 35.5 = 58.5 u.",
},

{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Explain the formation of a chlorine molecule using covalent bonding.",
    answer: "Each chlorine atom has seven electrons in its outermost shell and needs one more electron for a stable configuration. Two chlorine atoms share one pair of electrons. Each atom contributes one electron to this shared pair. This forms a single covalent bond, represented as Cl–Cl or Cl₂.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Explain the formation of magnesium oxide through ionic bonding.",
    answer: "A magnesium atom has two electrons in its outermost shell and loses both to form Mg²⁺. An oxygen atom gains these two electrons to form O²⁻. The oppositely charged ions attract each other through electrostatic forces, forming ionic magnesium oxide (MgO).",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Compare the electrical conductivity of ionic compounds in solid, molten and aqueous states.",
    answer: "In the solid state, ions are held in fixed positions and cannot move freely, so ionic compounds generally do not conduct electricity. In the molten state, ions become mobile and can carry electric charge. When dissolved in water, many ionic compounds separate into mobile ions and conduct electricity.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Differentiate between ionic and covalent compounds on the basis of formation, melting points and electrical conductivity.",
    answer: "Ionic compounds form through electron transfer and the attraction between oppositely charged ions. They generally have high melting points and conduct electricity when molten or dissolved in water. Covalent compounds form through sharing of electrons. Many have relatively low melting points and generally do not conduct electricity because they do not contain freely moving ions.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Write the formulae of magnesium chloride, aluminium oxide and calcium hydroxide using their valencies.",
    answer: "1. Magnesium chloride: Mg has valency 2 and Cl has valency 1, giving MgCl₂. 2. Aluminium oxide: Al has valency 3 and O has valency 2, giving Al₂O₃. 3. Calcium hydroxide: Ca has valency 2 and OH has valency 1, giving Ca(OH)₂.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Explain the difference between molecular mass and formula unit mass with suitable examples and calculations.",
    answer: "Molecular mass is the sum of the atomic masses of all atoms in a molecule. For water (H₂O), it is (2 × 1) + 16 = 18 u. Formula unit mass is the sum of the atomic masses represented in the formula unit of an ionic compound. For sodium chloride (NaCl), it is 23 + 35.5 = 58.5 u.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Calculate the molecular masses of water (H₂O), ammonia (NH₃) and methane (CH₄). Take H = 1 u, O = 16 u, N = 14 u and C = 12 u.",
    answer: "Water: (2 × 1) + 16 = 18 u. Ammonia: 14 + (3 × 1) = 17 u. Methane: 12 + (4 × 1) = 16 u.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Explain how the law of conservation of mass supports Dalton's atomic theory.",
    answer: "Dalton proposed that atoms are neither created nor destroyed during chemical reactions; they are only rearranged. Therefore, the total number and mass of atoms remain unchanged in a chemical reaction. This explains why the total mass of reactants equals the total mass of products in a closed system.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Calculate the formula unit masses of calcium oxide (CaO) and aluminium oxide (Al₂O₃). Take Ca = 40 u, Al = 27 u and O = 16 u.",
    answer: "Calcium oxide: 40 + 16 = 56 u. Aluminium oxide: (2 × 27) + (3 × 16) = 54 + 48 = 102 u.",
},
{
    chapter: 9,
    difficulty: "medium",
    length: "long",
    question: "Explain why the properties of a compound can be very different from the properties of the elements that form it.",
    answer: "When elements combine chemically, their atoms form new arrangements and chemical bonds. The resulting compound has a different composition and structure from its constituent elements. For example, hydrogen is combustible and oxygen supports combustion, but water, formed from these elements, is used to extinguish many fires.",
},

{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "A compound contains 40% calcium and 60% oxygen by mass. What mass of oxygen will combine with 20 g of calcium?",
    answer: "The mass ratio of calcium to oxygen is 40:60 = 2:3. Therefore, 20 g of calcium combines with 30 g of oxygen.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "If 12 g of carbon reacts completely with 32 g of oxygen, what mass of carbon dioxide is formed?",
    answer: "By the law of conservation of mass, 12 + 32 = 44 g of carbon dioxide is formed.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "What is the simplest whole-number ratio of magnesium and oxygen atoms in magnesium oxide?",
    answer: "1:1, as the formula of magnesium oxide is MgO.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "How many total atoms are represented in one formula unit of aluminium oxide (Al₂O₃)?",
    answer: "Five atoms: two aluminium atoms and three oxygen atoms.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "What is the total number of shared electron pairs in one nitrogen molecule (N₂)?",
    answer: "Three shared pairs, forming a triple covalent bond.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "Why is the formula of calcium nitrate written as Ca(NO₃)₂ instead of CaNO₃?",
    answer: "Calcium has a 2+ charge, while nitrate has a 1− charge. Two nitrate ions are needed to balance one calcium ion.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "What is the formula unit mass of magnesium chloride (MgCl₂)? Take Mg = 24 u and Cl = 35.5 u.",
    answer: "24 + (2 × 35.5) = 95 u.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "How many oxygen atoms are present in three molecules of carbon dioxide?",
    answer: "Each CO₂ molecule contains two oxygen atoms. Therefore, three molecules contain 3 × 2 = 6 oxygen atoms.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "Why is the formula of an ionic compound electrically neutral?",
    answer: "Because the total positive charge of its cations equals the total negative charge of its anions.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "short",
    question: "If 18 g of water contains 2 g of hydrogen, what mass of oxygen does it contain?",
    answer: "18 − 2 = 16 g of oxygen.",
},

{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "A sample of water contains 4 g of hydrogen and 32 g of oxygen. Another sample contains 6 g of hydrogen. What mass of oxygen should it contain according to the law of constant proportions?",
    answer: "The hydrogen-to-oxygen mass ratio is 4:32 = 1:8. Therefore, 6 g of hydrogen combines with 6 × 8 = 48 g of oxygen.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "In an experiment, 25 g of a substance reacts with 15 g of another substance to form a product. If only 35 g of product is collected, does this necessarily violate the law of conservation of mass?",
    answer: "No. Some product may have been lost during collection, or the reaction may have produced a gas that escaped. The law applies when all reactants and products are accounted for in a closed system.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "An element X has valency 3 and element Y has valency 2. Write the formula of their compound and explain the charge balance.",
    answer: "The formula is X₂Y₃. Two X atoms contribute a total charge of +6, while three Y atoms contribute −6, making the compound electrically neutral.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "Calculate the molecular mass of sulphuric acid (H₂SO₄). Take H = 1 u, S = 32 u and O = 16 u.",
    answer: "Molecular mass = (2 × 1) + 32 + (4 × 16) = 2 + 32 + 64 = 98 u.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "Calculate the formula unit mass of aluminium sulphate [Al₂(SO₄)₃]. Take Al = 27 u, S = 32 u and O = 16 u.",
    answer: "Formula unit mass = (2 × 27) + 3 × [32 + (4 × 16)] = 54 + 3 × 96 = 342 u.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "Why does the formula Na₂O represent a neutral compound even though it contains charged ions?",
    answer: "Each sodium ion has a +1 charge, so two sodium ions contribute +2. The oxide ion has a −2 charge. Their total charge is zero, making Na₂O electrically neutral.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "A compound has a formula mass of 100 u and contains one calcium atom of mass 40 u. If the remaining mass is due to oxygen, how many oxygen atoms does its formula contain?",
    answer: "Mass due to oxygen = 100 − 40 = 60 u. Since each oxygen atom has a mass of 16 u, the remaining mass does not correspond to a whole number of oxygen atoms. Therefore, the given information is insufficient or inconsistent for a formula containing only calcium and oxygen.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "A compound contains 24 g of magnesium and 16 g of oxygen. Show that its magnesium-to-oxygen mass ratio is consistent with magnesium oxide.",
    answer: "The mass ratio is 24:16 = 3:2. However, magnesium oxide has a 1:1 atom ratio, not a 1:1 mass ratio. Using atomic masses 24 u and 16 u, its mass ratio is 24:16 = 3:2, so the given sample is consistent with MgO.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "Why can the formula of an ionic compound be simplified to the smallest whole-number ratio of ions?",
    answer: "An ionic solid consists of a large arrangement of positive and negative ions rather than separate molecules. Its formula represents the simplest whole-number ratio in which the total charges balance.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "medium",
    question: "A student claims that all compounds containing non-metals must be covalent. Why is this statement not always a reliable way to identify bonding?",
    answer: "The type of bonding depends on how atoms combine, not just on whether the elements are metals or non-metals. Although many compounds of non-metals are covalent, the actual bonding must be considered from their electron sharing or transfer.",
},

{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "A chemical reaction is carried out in a closed container. Initially, the reactants have a total mass of 85 g. After the reaction, 52 g of solid product and a gas are obtained. Calculate the mass of gas produced and explain the principle used.",
    answer: "According to the law of conservation of mass, the total mass of products must equal the total mass of reactants. Therefore, mass of gas = 85 − 52 = 33 g. The gas has a mass of 33 g.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "Two samples of a compound are analysed. The first contains 3 g of element A and 12 g of element B. The second contains 5 g of element A and 20 g of element B. Show whether the results support the law of constant proportions.",
    answer: "For the first sample, the mass ratio A:B = 3:12 = 1:4. For the second sample, the ratio is 5:20 = 1:4. Since both samples have the same mass ratio of their elements, the results support the law of constant proportions.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "An element M forms an ionic compound with oxygen. If M has valency 3, determine the chemical formula of the compound. Then calculate its formula unit mass if M = 27 u and O = 16 u.",
    answer: "Oxygen has valency 2 and M has valency 3. Interchanging the valencies gives the formula M₂O₃. Formula unit mass = (2 × 27) + (3 × 16) = 54 + 48 = 102 u.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "Calculate the molecular mass of glucose (C₆H₁₂O₆). Also determine the total number of atoms in one molecule. Take C = 12 u, H = 1 u and O = 16 u.",
    answer: "Molecular mass = (6 × 12) + (12 × 1) + (6 × 16) = 72 + 12 + 96 = 180 u. Total number of atoms = 6 + 12 + 6 = 24 atoms.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "Explain why the formula of aluminium sulphate is Al₂(SO₄)₃. Also calculate its formula unit mass using Al = 27 u, S = 32 u and O = 16 u.",
    answer: "Aluminium forms Al³⁺ ions, while sulphate forms SO₄²⁻ ions. Two aluminium ions give a total charge of +6, and three sulphate ions give a total charge of −6. Thus, the neutral formula is Al₂(SO₄)₃. Formula unit mass = (2 × 27) + 3 × [32 + (4 × 16)] = 54 + 288 = 342 u.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "Compare the bonding and electrical conductivity of sodium chloride and carbon dioxide. Explain why their behaviour differs.",
    answer: "Sodium chloride is an ionic compound formed by the transfer of electrons from sodium to chlorine. It contains oppositely charged ions and conducts electricity when molten or dissolved in water because its ions can move freely. Carbon dioxide is a covalent compound formed by sharing electrons between carbon and oxygen atoms. It consists of neutral molecules and generally does not conduct electricity because it does not contain freely moving ions.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "A compound contains 46 g of sodium and 16 g of oxygen. Calculate the simplest ratio of sodium and oxygen atoms using their atomic masses, and identify its formula. Take Na = 23 u and O = 16 u.",
    answer: "Number ratio of sodium to oxygen = (46 ÷ 23):(16 ÷ 16) = 2:1. Therefore, the simplest formula is Na₂O.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "Dalton's atomic theory helped explain the laws of chemical combination. Explain how the ideas of atoms combining in fixed whole-number ratios account for the law of constant proportions.",
    answer: "Dalton proposed that compounds form when atoms of different elements combine in fixed, simple whole-number ratios. Since atoms of each element have a definite mass, this fixed atomic ratio produces a constant mass ratio in a particular compound. Therefore, a pure compound always contains its elements in the same proportion by mass, supporting the law of constant proportions.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "A student calculates the molecular mass of H₂SO₄ as 49 u by adding the atomic masses incorrectly. Calculate the correct molecular mass and explain the correct method.",
    answer: "The formula H₂SO₄ contains 2 hydrogen atoms, 1 sulphur atom and 4 oxygen atoms. Molecular mass = (2 × 1) + (1 × 32) + (4 × 16) = 2 + 32 + 64 = 98 u. The atomic mass of each element must be multiplied by the number of its atoms before adding the values.",
},
{
    chapter: 9,
    difficulty: "hard",
    length: "long",
    question: "A compound has the formula Ca₃(PO₄)₂. Calculate its formula unit mass and determine the total number of atoms represented in one formula unit. Take Ca = 40 u, P = 31 u and O = 16 u.",
    answer: "Formula unit mass = (3 × 40) + (2 × 31) + (8 × 16) = 120 + 62 + 128 = 310 u. Total number of atoms = 3 calcium + 2 phosphorus + 8 oxygen = 13 atoms.",
},

{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "How is sound produced?",
    answer: "Sound is produced by vibrating objects.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What is a vibration?",
    answer: "A repeated to-and-fro motion of an object about its mean position.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "Does sound need a medium to travel?",
    answer: "Yes, sound needs a material medium such as a solid, liquid or gas to travel.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What type of wave is sound in air?",
    answer: "A longitudinal mechanical wave.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What are compressions in a sound wave?",
    answer: "Regions where particles of the medium are closer together, producing higher pressure and density.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What are rarefactions?",
    answer: "Regions where particles of the medium are farther apart, producing lower pressure and density.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of frequency?",
    answer: "Hertz (Hz).",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What is the SI unit of wavelength?",
    answer: "Metre (m).",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What is the audible frequency range for humans?",
    answer: "Approximately 20 Hz to 20,000 Hz.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "short",
    question: "What are ultrasonic waves?",
    answer: "Sound waves with frequencies greater than 20,000 Hz.",
},

{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "Why does a vibrating tuning fork produce sound?",
    answer: "When a tuning fork is struck, its prongs begin to vibrate. These vibrations disturb the surrounding air, producing sound waves that travel to our ears.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "Why can sound not travel through a vacuum?",
    answer: "Sound is a mechanical wave that requires particles of a material medium to transfer vibrations. A vacuum has no particles to carry these vibrations, so sound cannot travel through it.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "Explain how sound travels through air.",
    answer: "A vibrating object makes nearby air particles vibrate. These particles pass the disturbance to neighbouring particles, creating alternate compressions and rarefactions that travel through the air as a sound wave.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between a longitudinal wave and a transverse wave?",
    answer: "In a longitudinal wave, particles of the medium vibrate parallel to the direction of wave propagation. In a transverse wave, particles vibrate perpendicular to the direction of wave propagation.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "Define wavelength and frequency of a sound wave.",
    answer: "Wavelength is the distance between two consecutive compressions or two consecutive rarefactions. Frequency is the number of complete vibrations or oscillations occurring per second at a point.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What is the time period of a sound wave?",
    answer: "The time period is the time taken to complete one full oscillation. It is measured in seconds and is related to frequency by T = 1/f.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What is amplitude in a sound wave?",
    answer: "Amplitude is the maximum change in the density of the medium from its average value during a sound wave. It is related to the strength of the wave.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What is the difference between pitch and loudness?",
    answer: "Pitch is the sensation that helps us distinguish high-pitched and low-pitched sounds and depends mainly on frequency. Loudness is the sensation of how loud or soft a sound seems and depends mainly on amplitude and intensity.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What is an echo?",
    answer: "An echo is a reflected sound heard separately from the original sound after it travels to a reflecting surface and returns to the listener.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "medium",
    question: "What are infrasonic waves? Give one example of an animal that can detect them.",
    answer: "Infrasonic waves are sound waves with frequencies below 20 Hz. Elephants are known to detect infrasonic sounds.",
},

{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Explain how sound is produced and describe an activity using a tuning fork to demonstrate it.",
    answer: "Sound is produced by vibrating objects. To demonstrate this, strike a tuning fork gently against a soft rubber pad and bring it near your ear. You will hear a sound because its prongs are vibrating. If a vibrating prong is gently brought into contact with the surface of water, small waves appear. This shows that the prongs are vibrating and producing sound.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Describe how sound propagates through a material medium using the terms compression and rarefaction.",
    answer: "When an object vibrates, it makes nearby particles of the medium vibrate. These particles move to and fro about their mean positions and transfer the disturbance to neighbouring particles. This produces alternate regions of high density and pressure called compressions and low density and pressure called rarefactions. These regions travel through the medium as a sound wave.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Why is sound called a mechanical longitudinal wave? Explain both terms.",
    answer: "Sound is called a mechanical wave because it requires a material medium to propagate and cannot travel through a vacuum. It is called a longitudinal wave because the particles of the medium vibrate parallel to the direction in which the sound wave travels. This motion produces compressions and rarefactions.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Explain how sound travels through solids, liquids and gases. In which of these does it generally travel fastest?",
    answer: "Sound travels through solids, liquids and gases by transferring vibrations from one particle to neighbouring particles. The particles themselves do not travel along with the wave; they vibrate about their mean positions. Sound generally travels fastest in solids, slower in liquids and slowest in gases because particles are more closely connected in solids.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Define wavelength, frequency and time period of a sound wave. Write the relationship between frequency and time period.",
    answer: "Wavelength is the distance between two consecutive compressions or two consecutive rarefactions. Frequency is the number of complete oscillations per second. Time period is the time taken for one complete oscillation. Frequency and time period are reciprocals of each other: T = 1/f, where T is the time period and f is the frequency.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Explain the relationship between amplitude, intensity and loudness of sound.",
    answer: "Amplitude represents the maximum change in density of the medium during a sound wave. Intensity is the sound energy passing through a unit area perpendicular to the direction of propagation per unit time. A sound wave with greater amplitude generally carries greater intensity and is perceived as louder. Loudness is the human perception of the strength of sound.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "What is the audible range of sound for humans? Differentiate between infrasonic, audible and ultrasonic sounds.",
    answer: "The approximate audible frequency range for humans is 20 Hz to 20,000 Hz. Infrasonic sounds have frequencies below 20 Hz and are generally not heard by humans. Audible sounds fall between 20 Hz and 20,000 Hz. Ultrasonic sounds have frequencies above 20,000 Hz and are also beyond normal human hearing.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "Explain reflection of sound and describe how an echo is produced.",
    answer: "Reflection of sound occurs when sound waves strike a surface and bounce back into the same medium. When the reflected sound reaches a listener after a sufficient time gap, it is heard separately from the original sound and is called an echo. Large, hard surfaces such as cliffs and walls can reflect sound effectively.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "What is reverberation? Explain why it occurs and mention one way to reduce it.",
    answer: "Reverberation is the persistence of sound in an enclosed space due to repeated reflections from walls, ceilings and other surfaces. These reflected sounds continue to reach the listener even after the original sound has stopped. It can be reduced by using sound-absorbing materials such as curtains, carpets and acoustic panels.",
},
{
    chapter: 10,
    difficulty: "easy",
    length: "long",
    question: "What are ultrasonic waves? Explain any two applications of these waves.",
    answer: "Ultrasonic waves are sound waves with frequencies greater than 20,000 Hz. They are used in medical ultrasonography to produce images of internal body structures. They are also used in SONAR systems to detect underwater objects and measure distances by analysing reflected sound waves.",
},

{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What is the relationship between the speed, frequency and wavelength of a sound wave?",
    answer: "v = fλ, where v is speed, f is frequency and λ is wavelength.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What happens to the pitch of a sound when its frequency increases?",
    answer: "Its pitch increases.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What is the minimum time gap generally required to hear a distinct echo?",
    answer: "Approximately 0.1 seconds.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What is SONAR?",
    answer: "SONAR stands for Sound Navigation and Ranging. It uses reflected sound waves to detect underwater objects and measure distances.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "Which property of sound determines its pitch?",
    answer: "Frequency.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "Which property of sound is mainly related to its loudness?",
    answer: "Amplitude, which is related to the intensity of the sound wave.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What is the approximate speed of sound in air at room temperature?",
    answer: "Approximately 343 m/s.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "Which instrument is used to measure sound level?",
    answer: "A sound level meter.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "Why are soft materials used in auditoriums?",
    answer: "They absorb sound and reduce unwanted reflections and reverberation.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "short",
    question: "What is the frequency of a wave whose time period is 0.02 seconds?",
    answer: "f = 1/T = 1/0.02 = 50 Hz.",
},

{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "A sound wave has a frequency of 500 Hz and a wavelength of 0.68 m. Calculate its speed.",
    answer: "Using v = fλ, speed = 500 × 0.68 = 340 m/s.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "A sound wave travels at 330 m/s and has a frequency of 165 Hz. Calculate its wavelength.",
    answer: "Using λ = v/f, wavelength = 330/165 = 2 m.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "Why can two sounds of the same frequency have different loudness?",
    answer: "They may have different amplitudes and intensities. A sound wave with greater amplitude generally carries more energy and is perceived as louder.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "A person hears an echo 2 seconds after shouting. If the speed of sound is 340 m/s, calculate the distance of the reflecting surface.",
    answer: "The sound travels to the surface and back, so total distance = 340 × 2 = 680 m. Distance to the surface = 680/2 = 340 m.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "Why is the distance to an obstacle divided by two when calculating it using an echo?",
    answer: "The measured time includes the sound's journey from the source to the obstacle and its return journey. Therefore, the total distance travelled is twice the actual distance to the obstacle.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "How does increasing the frequency of a sound wave affect its wavelength when the speed remains constant?",
    answer: "Wavelength decreases because frequency and wavelength are inversely proportional when wave speed is constant, according to v = fλ.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "Why can dolphins use ultrasonic sounds to locate objects underwater?",
    answer: "Dolphins produce high-frequency sounds that reflect from objects. By detecting the returning echoes, they can obtain information about the objects' positions and distances.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "Explain why a megaphone helps a person direct sound towards a particular direction.",
    answer: "A megaphone guides sound waves through its gradually widening shape, concentrating more sound energy in the forward direction and reducing its spread in other directions.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "Why is ultrasound useful for detecting small cracks inside metal blocks?",
    answer: "Ultrasonic waves can travel through metals and reflect from internal cracks or defects. By analysing the reflected waves, hidden defects can be located without breaking the metal block.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "medium",
    question: "What happens to the frequency and wavelength of sound when it enters another medium, assuming its frequency remains unchanged?",
    answer: "The frequency remains unchanged because it is determined by the source. The wavelength changes according to the speed of sound in the new medium, since v = fλ.",
},

{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "A sound wave has a frequency of 250 Hz and travels through air at 340 m/s. Calculate its wavelength and time period.",
    answer: "Given: f = 250 Hz and v = 340 m/s. Wavelength = v/f = 340/250 = 1.36 m. Time period = 1/f = 1/250 = 0.004 s.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "A ship sends an ultrasonic signal towards the seabed and receives its echo after 4 seconds. If the speed of sound in seawater is 1500 m/s, calculate the depth of the sea.",
    answer: "The sound travels to the seabed and returns. Total distance = speed × time = 1500 × 4 = 6000 m. Depth = 6000/2 = 3000 m.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "Explain the working principle of SONAR and describe how it is used to measure the depth of the sea.",
    answer: "SONAR works on the principle of reflection of sound. A ship sends ultrasonic pulses towards the seabed using a transmitter. The pulses reflect from the seabed and return as echoes, which are detected by a receiver. If the time taken for the return journey and the speed of sound in seawater are known, the depth can be calculated using d = vt/2.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "Differentiate between echo and reverberation. Explain how their effects can be controlled in an auditorium.",
    answer: "An echo is a reflected sound heard separately from the original sound after a noticeable time gap. Reverberation is the persistence of sound due to multiple reflections that overlap with the original sound. In an auditorium, excessive reflection can be reduced using curtains, carpets, cushioned seats and sound-absorbing panels.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "A person standing in front of a large wall hears an echo after 0.5 seconds. Calculate the distance of the wall if the speed of sound is 344 m/s. Also explain why the total distance is divided by two.",
    answer: "Total distance travelled by sound = 344 × 0.5 = 172 m. Since the sound travels to the wall and returns, the distance of the wall = 172/2 = 86 m. The division by two accounts for the outward and return journeys.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "Explain the medical uses of ultrasound and describe how an ultrasound image is formed.",
    answer: "Ultrasound is used in medical imaging to examine internal organs and monitor the development of a foetus. A device sends ultrasonic waves into the body. Different tissues reflect these waves differently. The returning echoes are detected and processed by a computer to produce an image of internal structures.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "A sound wave travels at 320 m/s and has a wavelength of 0.8 m. Calculate its frequency and time period. What does the frequency tell us about the sound?",
    answer: "Frequency = v/λ = 320/0.8 = 400 Hz. Time period = 1/f = 1/400 = 0.0025 s. The frequency tells us how many complete vibrations occur each second and is related to the pitch of the sound.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "Explain how ultrasound is used to clean objects with complicated shapes or tiny openings.",
    answer: "The object is placed in a cleaning liquid through which ultrasonic waves are passed. These waves produce rapid vibrations and tiny bubbles in the liquid. Their activity helps dislodge dirt and impurities from narrow gaps and difficult-to-reach surfaces.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "A sound wave has a frequency of 800 Hz and a wavelength of 0.425 m. Calculate its speed. If its frequency doubles in the same medium, what will happen to its wavelength?",
    answer: "Initial speed = fλ = 800 × 0.425 = 340 m/s. When frequency doubles to 1600 Hz in the same medium, speed remains 340 m/s. New wavelength = 340/1600 = 0.2125 m, which is half the original wavelength.",
},
{
    chapter: 10,
    difficulty: "medium",
    length: "long",
    question: "Describe how the human ear receives sound and enables us to hear it.",
    answer: "Sound waves enter the ear through the ear canal and make the eardrum vibrate. These vibrations are transmitted and amplified by three small bones in the middle ear. The vibrations reach the cochlea in the inner ear, where sensory hair cells convert them into electrical signals. The auditory nerve carries these signals to the brain, which interprets them as sound.",
},

{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "A sound wave has a frequency of 2,000 Hz. How many complete oscillations occur in 0.5 seconds?",
    answer: "Number of oscillations = frequency × time = 2000 × 0.5 = 1000 oscillations.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "A sound wave travels at 340 m/s and has a wavelength of 0.85 m. Calculate its frequency.",
    answer: "f = v/λ = 340/0.85 = 400 Hz.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "Why does the frequency of a sound remain unchanged when it enters a different medium?",
    answer: "The frequency is determined by the vibrating source, so it remains unchanged when the wave enters another medium.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "What is the minimum approximate distance of a reflecting surface required to hear a distinct echo in air at 340 m/s?",
    answer: "Distance = vt/2 = (340 × 0.1)/2 = 17 m.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "If the amplitude of a sound wave is doubled, how does its intensity change, assuming the other conditions remain unchanged?",
    answer: "Intensity becomes four times because intensity is proportional to the square of amplitude.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "What characteristic allows us to distinguish two sounds having the same pitch and loudness?",
    answer: "Quality or timbre.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "A sound wave has a time period of 0.005 seconds. Is it audible to a normal human ear?",
    answer: "Frequency = 1/0.005 = 200 Hz. Since this lies within the approximate human audible range of 20 Hz to 20,000 Hz, it is audible.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "Why does sound generally travel faster through steel than through air?",
    answer: "Particles in steel are more strongly connected, allowing mechanical vibrations to be transmitted much faster than in air.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "If the wavelength of a sound wave is halved while its speed remains constant, what happens to its frequency?",
    answer: "Its frequency doubles because frequency and wavelength are inversely proportional when speed is constant.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "short",
    question: "What happens to the energy carried by a sound wave as it spreads farther from a source?",
    answer: "Its intensity generally decreases as the sound energy spreads over a larger area.",
},

{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A sound wave travels 1,720 m in air at 344 m/s. Calculate the time taken. How would the time change if its speed were 331 m/s?",
    answer: "At 344 m/s, time = 1720/344 = 5 s. At 331 m/s, time = 1720/331 ≈ 5.20 s. The sound takes approximately 0.20 s longer at the lower speed.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A ship receives an echo from an underwater object after 5 seconds. If sound travels through seawater at 1,525 m/s, calculate the object's distance from the ship.",
    answer: "Total distance travelled = 1525 × 5 = 7625 m. Distance to the object = 7625/2 = 3812.5 m.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "Two sound waves travel through the same medium. Wave A has a frequency of 400 Hz, while wave B has a frequency of 800 Hz. Compare their wavelengths.",
    answer: "Since both waves travel at the same speed, wavelength is inversely proportional to frequency. Therefore, the wavelength of wave A is twice that of wave B.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A vehicle's ultrasonic sensor detects an obstacle 1.2 m away. If sound travels through air at 345 m/s, calculate the time taken by the signal to travel to the obstacle and return.",
    answer: "Total distance = 2 × 1.2 = 2.4 m. Time = distance/speed = 2.4/345 ≈ 0.00696 s, or 6.96 ms.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "Two sound sources produce sounds with identical frequencies and amplitudes but different waveforms. Why might their sounds still be distinguishable?",
    answer: "They may have different qualities or timbres because their waveforms and combinations of overtones differ. This allows us to distinguish their sounds even when pitch and loudness are similar.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A sound wave has a wavelength of 1.5 m and travels at 330 m/s. Calculate its frequency and determine whether it is audible to humans.",
    answer: "Frequency = v/λ = 330/1.5 = 220 Hz. This frequency lies within the approximate human audible range, so it is audible.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A person hears an echo after 0.8 seconds. Calculate the distance of the reflecting surface if the speed of sound is 340 m/s. What would happen to the echo time if the surface were twice as far away?",
    answer: "Distance = vt/2 = (340 × 0.8)/2 = 136 m. If the surface is twice as far away, the sound travels twice the total distance, so the echo time becomes 1.6 seconds.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "The frequency of a sound wave is 500 Hz in air. If its speed changes from 340 m/s in air to 1,500 m/s in water, calculate its wavelength in both media.",
    answer: "In air: λ = 340/500 = 0.68 m. In water: λ = 1500/500 = 3 m. The frequency remains unchanged while the wavelength increases.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "A sound wave travels through a medium and produces 12 complete compressions in 0.04 seconds at a fixed point. Calculate its frequency and time period.",
    answer: "Frequency = 12/0.04 = 300 Hz. Time period = 1/300 ≈ 0.00333 s.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "medium",
    question: "Why can a sound wave carry energy from one place to another without transporting the medium's particles along with it?",
    answer: "The particles of the medium only vibrate about their mean positions. They transfer energy to neighbouring particles through these vibrations, allowing the disturbance and energy to travel without the particles moving along with the wave.",
},

{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "A ship sends an ultrasonic signal towards the seabed and receives its echo after 5 seconds. If the speed of sound in seawater is 1,525 m/s, calculate the depth of the sea. Explain why ultrasound is suitable for this purpose.",
    answer: "Total distance travelled = speed × time = 1525 × 5 = 7625 m. Depth = 7625/2 = 3812.5 m. Ultrasound is suitable because its high frequency allows it to be used for detecting underwater objects and measuring distances through reflected signals.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "The speed of sound in air is approximately 344 m/s at 22°C and 331 m/s at 0°C. Calculate the difference in the time taken by sound to travel 1,720 m at these two temperatures.",
    answer: "At 22°C: time = 1720/344 = 5 s. At 0°C: time = 1720/331 ≈ 5.20 s. Difference = 5.20 − 5 = 0.20 s approximately. Sound takes longer to travel the same distance at the lower temperature.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "Two sound waves A and B travel through the same medium at 345 m/s. Their wavelengths are 0.5 m and 1.5 m respectively. Calculate their frequencies and compare their pitches.",
    answer: "For wave A: f = 345/0.5 = 690 Hz. For wave B: f = 345/1.5 = 230 Hz. Wave A has three times the frequency of wave B, so it has a higher pitch.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "Explain how a density-distance graph of a longitudinal sound wave represents compressions, rarefactions and wavelength.",
    answer: "In a density-distance graph, regions where density is higher than the average represent compressions, while regions where density is lower than the average represent rarefactions. A compression appears as a peak and a rarefaction as a trough. The distance between two consecutive compression peaks or two consecutive rarefaction troughs represents one wavelength.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "A sound wave has a frequency of 680 Hz and travels at 340 m/s. Calculate its wavelength and time period. If its frequency is reduced to half in the same medium, calculate the new wavelength.",
    answer: "Initial wavelength = v/f = 340/680 = 0.5 m. Initial time period = 1/680 ≈ 0.00147 s. New frequency = 680/2 = 340 Hz. New wavelength = 340/340 = 1 m. The wavelength doubles when frequency is halved while speed remains constant.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "A sound source produces waves with an amplitude of 2 units. Another source produces waves with an amplitude of 6 units under otherwise identical conditions. Compare their intensities and explain the relationship used.",
    answer: "Intensity is proportional to the square of amplitude. Therefore, the intensity ratio is 2²:6² = 4:36 = 1:9. The second sound wave has nine times the intensity of the first.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "Two identical sound sources are placed at equal distances from a reflecting cliff, one in air and the other in water. The echo takes 4.5 times longer to return through air than through water. Determine the ratio of the speed of sound in air to that in water.",
    answer: "For equal distances, echo time is inversely proportional to sound speed. Therefore, t_air/t_water = v_water/v_air = 4.5. Hence, v_air/v_water = 1/4.5 = 2/9.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "Explain the difference between pitch, loudness and quality of sound. How do frequency, amplitude and waveform help determine these characteristics?",
    answer: "Pitch is the sensation that helps distinguish high and low sounds and depends mainly on frequency. Higher frequency produces a higher pitch. Loudness describes how strong or weak a sound seems and is related to its intensity, which depends on amplitude. Quality or timbre helps distinguish sounds produced by different sources even when their pitch and loudness are similar. It depends on the waveform and the combination of overtones present in the sound.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "A student claims that sound travels faster in air at 0°C than at 22°C because cooler air is denser. Using the given speeds of 331 m/s at 0°C and 344 m/s at 22°C, evaluate the claim and calculate how long sound takes to travel 1,032 m at each temperature.",
    answer: "The claim is incorrect for the given conditions. Sound travels faster at 22°C, where its speed is 344 m/s, than at 0°C, where its speed is 331 m/s. At 22°C: time = 1032/344 = 3 s. At 0°C: time = 1032/331 ≈ 3.12 s. Therefore, sound takes approximately 0.12 s longer at 0°C.",
},
{
    chapter: 10,
    difficulty: "hard",
    length: "long",
    question: "A bat emits an ultrasonic sound towards an insect and receives the reflected sound after 0.04 seconds. If sound travels through air at 340 m/s, calculate the distance of the insect. Explain the principle involved.",
    answer: "Total distance travelled by sound = 340 × 0.04 = 13.6 m. Distance to the insect = 13.6/2 = 6.8 m. This process is called echolocation. The bat emits ultrasonic waves and uses their reflected echoes to determine the location of objects.",
},

{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is reproduction?",
    answer: "Reproduction is the biological process by which living organisms produce new individuals of their own kind.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What are the two main types of reproduction?",
    answer: "Asexual reproduction and sexual reproduction.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "How many parents are involved in asexual reproduction?",
    answer: "Only one parent.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is vegetative propagation?",
    answer: "A type of asexual reproduction in plants in which new plants develop from vegetative parts such as roots, stems or leaves.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is budding?",
    answer: "A type of asexual reproduction in which a small outgrowth called a bud develops on the parent and grows into a new individual.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is pollination?",
    answer: "The transfer of pollen grains from the anther to the stigma of a flower.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is fertilisation?",
    answer: "The fusion of a male gamete with a female gamete to form a zygote.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is a gamete?",
    answer: "A specialised reproductive cell that takes part in sexual reproduction.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is the male reproductive part of a flower called?",
    answer: "Stamen.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "short",
    question: "What is the female reproductive part of a flower called?",
    answer: "Pistil or carpel.",
},

{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between sexual and asexual reproduction.",
    answer: "Asexual reproduction involves one parent and does not require the fusion of gametes. Sexual reproduction involves the fusion of male and female gametes and generally produces offspring with variations.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What are clones? Why are they produced through asexual reproduction?",
    answer: "Clones are genetically identical or nearly identical copies of an organism. Asexual reproduction generally involves one parent and produces offspring without the fusion of gametes, so there is very little genetic variation.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "Name four methods of vegetative propagation in plants.",
    answer: "The four methods are cutting, layering, grafting and tissue culture.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What is the role of meiosis in sexual reproduction?",
    answer: "Meiosis produces reproductive cells with half the usual chromosome number. This helps maintain the chromosome number of a species after fertilisation.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between self-pollination and cross-pollination.",
    answer: "Self-pollination occurs when pollen is transferred to the stigma of the same flower or another flower on the same plant. Cross-pollination occurs when pollen is transferred between flowers on different plants of the same species.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What are the main parts of a flower involved in reproduction?",
    answer: "The male reproductive part is the stamen, consisting of anther and filament. The female reproductive part is the pistil, consisting of stigma, style and ovary.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What happens to the ovule and ovary after fertilisation in a flowering plant?",
    answer: "The ovule develops into a seed, while the ovary generally develops into a fruit.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "Differentiate between external and internal fertilisation.",
    answer: "External fertilisation occurs outside the female's body, usually in water. Internal fertilisation occurs inside the female reproductive system.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What are the functions of the testes and ovaries in humans?",
    answer: "Testes produce male gametes called sperm and the hormone testosterone. Ovaries produce female gametes called eggs and hormones such as oestrogen and progesterone.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "medium",
    question: "What is menstruation?",
    answer: "Menstruation is the periodic shedding of the uterine lining, along with blood and tissue, when pregnancy has not occurred.",
},

{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Explain the importance of reproduction in living organisms.",
    answer: "Reproduction is essential for the continuation of a species. Individual organisms have limited lifespans, but reproduction produces new individuals that replace them. It maintains populations across generations and passes hereditary information from parents to offspring. Sexual reproduction also introduces variations that can help populations adapt to changing environments.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Explain asexual reproduction with examples of budding and spore formation.",
    answer: "Asexual reproduction involves a single parent and does not require the fusion of gametes. In budding, a small outgrowth develops on the parent and eventually separates to form a new individual. Yeast and Hydra are examples. In spore formation, organisms produce specialised reproductive structures called spores, which can grow into new individuals under favourable conditions. Bread mould is an example.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Describe the four methods of vegetative propagation used in plants.",
    answer: "1. Cutting: A piece of stem containing buds is planted in soil and develops into a new plant. 2. Layering: A branch is bent towards the soil and covered until roots develop. 3. Grafting: A shoot from one plant is joined to the rooted stem of another plant. 4. Tissue culture: A small group of plant cells is grown under sterile conditions in a nutrient medium to produce many plantlets.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Describe the process of sexual reproduction in flowering plants.",
    answer: "Sexual reproduction in flowering plants involves the formation of male and female reproductive cells. Pollen grains are produced in the anther, while the female reproductive structure contains ovules inside the ovary. During pollination, pollen reaches the stigma. A pollen tube grows towards an ovule, allowing the male gamete to reach the female gamete. Their fusion forms a zygote, which develops into an embryo. The ovule becomes a seed and the ovary generally becomes a fruit.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Explain the structure and functions of the main parts of a flower.",
    answer: "A flower generally has four main whorls. Sepals protect the flower bud. Petals often attract pollinators. The stamen is the male reproductive part and consists of an anther, which produces pollen grains, and a filament that supports it. The pistil is the female reproductive part and consists of the stigma, style and ovary. The stigma receives pollen, the style connects it to the ovary, and the ovary contains ovules.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Explain the importance of pollination and describe the different agents that help in it.",
    answer: "Pollination is necessary for sexual reproduction in flowering plants because it transfers pollen grains to the stigma. This allows fertilisation to take place. Pollination may occur through wind, water or animals such as insects and birds. Different flowers have features that help attract or use these pollinating agents.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Describe the difference between external and internal fertilisation with examples.",
    answer: "External fertilisation occurs when male and female gametes fuse outside the female's body, usually in water. It is seen in animals such as frogs and many fish. Internal fertilisation occurs when gametes fuse inside the female reproductive system. It occurs in reptiles, birds and mammals, including humans. External fertilisation generally involves the release of many eggs, while internal fertilisation provides greater protection to the developing reproductive cells and embryo.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Describe the main organs of the human male reproductive system and their functions.",
    answer: "The main organs include the testes, scrotum, vas deferens, seminal vesicles, prostate gland, urethra and penis. The testes produce sperm and testosterone. The scrotum holds the testes outside the main body cavity and helps maintain a suitable temperature for sperm production. The vas deferens transports sperm. The seminal vesicles and prostate gland add fluids that form part of semen. The urethra carries semen out through the penis.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Describe the main organs of the human female reproductive system and their functions.",
    answer: "The main organs include the ovaries, oviducts, uterus, cervix and vagina. The ovaries produce eggs and female reproductive hormones. The oviducts transport eggs and are the usual site of fertilisation. The uterus is where an embryo can implant and develop during pregnancy. The cervix is the narrow lower part of the uterus, while the vagina connects the cervix to the outside of the body.",
},
{
    chapter: 11,
    difficulty: "easy",
    length: "long",
    question: "Explain the menstrual cycle and describe what happens when fertilisation does not occur.",
    answer: "The menstrual cycle is a repeating series of changes in the female reproductive system. During the cycle, an egg matures and is released from an ovary during ovulation. Meanwhile, the lining of the uterus becomes thicker in preparation for a possible pregnancy. If fertilisation and implantation do not occur, this lining breaks down and is shed through the vagina as menstruation. The cycle then begins again.",
},

{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is meiosis?",
    answer: "Meiosis is a type of cell division that reduces the chromosome number by half to produce reproductive cells.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is the chromosome number of a human gamete?",
    answer: "23 chromosomes.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is a zygote?",
    answer: "A zygote is the first cell formed by the fusion of male and female gametes.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is implantation?",
    answer: "Implantation is the process by which the developing embryo attaches to the lining of the uterus.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is ovulation?",
    answer: "Ovulation is the release of a mature egg from an ovary.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is the function of the placenta?",
    answer: "The placenta allows the exchange of nutrients, oxygen and waste materials between the mother and developing baby.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is gestation?",
    answer: "Gestation is the period during which an embryo or foetus develops inside the mother's body.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is metamorphosis?",
    answer: "Metamorphosis is a process in which an animal undergoes major changes in body form during its development.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "Why is the egg cell generally larger than the sperm cell?",
    answer: "The egg contains stored nutrients and cellular material that support the early stages of development.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "short",
    question: "What is reproductive health?",
    answer: "Reproductive health is a state of physical, mental and social well-being related to the reproductive system.",
},

{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "Why is meiosis necessary for sexual reproduction?",
    answer: "Meiosis reduces the chromosome number in gametes to half. During fertilisation, the fusion of two gametes restores the normal chromosome number of the species. This prevents the chromosome number from doubling in every generation.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "How does sexual reproduction produce genetic variation among offspring?",
    answer: "During meiosis, chromosomes are distributed into gametes in different combinations. During fertilisation, gametes from two parents combine. These processes create new combinations of genetic information, producing variation among offspring.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "Why are offspring produced through vegetative propagation usually genetically similar to their parent?",
    answer: "Vegetative propagation involves the growth of new plants from the parent's roots, stems or leaves. It generally occurs through mitotic cell division without the fusion of gametes, so the offspring retain almost the same genetic information as the parent.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "How do wind-pollinated flowers differ from insect-pollinated flowers?",
    answer: "Wind-pollinated flowers generally produce large quantities of light pollen and often have exposed anthers and feathery stigmas. Insect-pollinated flowers commonly have attractive colours, scents or nectar to attract insects.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "Why do plants produce a large number of pollen grains?",
    answer: "Many pollen grains are lost during transfer and never reach a suitable stigma. Producing large numbers increases the possibility that some pollen grains will successfully reach flowers and take part in fertilisation.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "Why do frogs generally lay many eggs during reproduction?",
    answer: "Frogs usually undergo external fertilisation in water. Many eggs and young ones may not survive because they are exposed to predators and environmental conditions. Producing many eggs increases the chances that some offspring will survive.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "What is the difference between an embryo and a foetus?",
    answer: "An embryo is the early developing stage formed after fertilisation. As development continues and the basic body structures become recognisable, it is called a foetus.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "Why does the uterine lining become thick during the menstrual cycle?",
    answer: "The uterine lining becomes thick and develops a rich blood supply to prepare for possible implantation and support the early development of an embryo.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "What is the importance of menstrual hygiene?",
    answer: "Menstrual hygiene helps maintain cleanliness, comfort and reproductive health. Using clean menstrual products, changing them regularly and maintaining personal hygiene can help reduce the risk of irritation and infection.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "medium",
    question: "What are sexually transmitted infections (STIs)? Give two examples.",
    answer: "STIs are infections that can spread mainly through sexual contact. Examples include HIV infection and gonorrhoea. Some STIs can be prevented through awareness, appropriate protective measures and medical guidance.",
},

{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Explain how meiosis maintains the chromosome number of a species across generations.",
    answer: "In sexually reproducing organisms, body cells generally contain two sets of chromosomes. Meiosis produces gametes with only one set, reducing the chromosome number by half. During fertilisation, a male and female gamete fuse, combining their chromosome sets and restoring the normal chromosome number. This maintains a relatively constant chromosome number across generations. In humans, gametes contain 23 chromosomes each, and the zygote formed after fertilisation contains 46 chromosomes.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Explain why genetic variation is important for the survival and evolution of a species.",
    answer: "Genetic variation means that individuals within a species have differences in their inherited characteristics. These differences arise through processes such as meiosis and fertilisation. When environmental conditions change, some variations may help individuals survive and reproduce more successfully. Over many generations, such variations can contribute to evolution and improve the ability of populations to adapt.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Compare cutting, grafting, layering and tissue culture as methods of vegetative propagation.",
    answer: "Cutting involves planting a piece of stem or another suitable plant part so that it develops roots and shoots. Layering involves encouraging roots to grow on a branch while it is still attached to the parent plant. Grafting joins a shoot or bud from one plant to the rooted part of another plant. Tissue culture involves growing plant cells or tissues in a nutrient medium under controlled, sterile conditions. All these methods help produce new plants without seeds and can preserve desirable characteristics.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Describe the journey of a pollen grain from pollination to fertilisation in a flowering plant.",
    answer: "During pollination, a pollen grain is transferred from the anther to the stigma. If it is compatible, it germinates and forms a pollen tube. The tube grows through the style towards an ovule inside the ovary. The male gamete travels through this tube and reaches the female gamete. Their fusion forms a zygote, which develops into an embryo. The ovule later develops into a seed, while the ovary generally develops into a fruit.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Explain how flower structure and pollination strategies are related to the agents of pollination.",
    answer: "Flowers have different structures that help them use different pollinating agents. Wind-pollinated flowers often have exposed anthers, feathery stigmas and light pollen that can travel through air. Insect-pollinated flowers may have bright petals, scents and nectar to attract insects. Some flowers are adapted to pollination by birds or other animals. These features increase the chances of pollen reaching a suitable stigma.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Compare external and internal fertilisation in animals with respect to location, number of eggs and chances of survival.",
    answer: "External fertilisation occurs outside the female's body, commonly in water, as seen in frogs and many fish. Such animals often release large numbers of eggs because many may not be fertilised or survive. Internal fertilisation occurs inside the female reproductive system, as seen in reptiles, birds and mammals. It generally provides greater protection to the gametes and developing embryo, so fewer eggs or offspring may be needed. Survival also depends on parental care and environmental conditions.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Describe the process of fertilisation and implantation in human beings.",
    answer: "During fertilisation, a sperm cell fuses with an egg cell, usually in the oviduct, forming a zygote. The zygote divides repeatedly as it moves towards the uterus and develops into an early embryo. The embryo then attaches to the thickened lining of the uterus. This process is called implantation and marks the establishment of pregnancy.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Explain the role of the placenta during pregnancy.",
    answer: "The placenta is a specialised structure that develops between the developing baby and the uterine wall. It allows oxygen and nutrients from the mother's blood to reach the developing baby. It also helps transfer carbon dioxide and waste materials from the baby's blood to the mother's blood for removal. The placenta connects to the developing baby through the umbilical cord. Maternal and foetal blood normally do not mix directly.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Describe the main stages of the menstrual cycle and explain what happens when fertilisation does not occur.",
    answer: "During the menstrual cycle, an egg develops and matures in an ovary. The uterine lining becomes thicker in preparation for possible implantation. Ovulation occurs when the mature egg is released from the ovary. If fertilisation and implantation do not occur, the thickened uterine lining breaks down and is shed through menstruation. A new menstrual cycle then begins.",
},
{
    chapter: 11,
    difficulty: "medium",
    length: "long",
    question: "Explain the importance of reproductive health education, hygiene and awareness of birth control methods.",
    answer: "Reproductive health education helps people understand the changes associated with reproductive maturity and make informed decisions. Personal and menstrual hygiene help maintain reproductive well-being. Awareness of birth control methods helps prevent unintended pregnancies. Some methods, such as condoms, can also reduce the risk of certain sexually transmitted infections. Reliable medical guidance is important when understanding reproductive health and choosing appropriate methods.",
},

{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why does fertilisation restore the diploid chromosome number?",
    answer: "Because two haploid gametes, each containing half the chromosome number, fuse to form a diploid zygote.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why is pollination necessary but not sufficient for fertilisation in flowering plants?",
    answer: "Pollination transfers pollen to the stigma, but fertilisation requires the male gamete to reach and fuse with the female gamete inside the ovule.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why can vegetative propagation preserve desirable characteristics of a plant?",
    answer: "It produces offspring that are generally genetically identical to the parent, preserving its desirable inherited characteristics.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "What would happen if meiosis did not reduce the chromosome number in gametes?",
    answer: "The chromosome number would double after every generation of fertilisation.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why is cross-pollination generally more likely to introduce genetic variation than self-pollination?",
    answer: "Cross-pollination can combine genetic material from different plants, producing new combinations of inherited characteristics.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why does the pollen tube grow towards the ovule?",
    answer: "It provides a pathway for the male gamete to reach the female gamete inside the ovule.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why is internal fertilisation advantageous for animals living on land?",
    answer: "It protects gametes from drying out and increases the chances of successful fertilisation without requiring external water.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why does the uterine lining need a rich blood supply?",
    answer: "It helps provide oxygen and nutrients to support an implanted embryo during early development.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why are organisms produced through asexual reproduction not necessarily completely identical in every characteristic?",
    answer: "Small variations can arise due to changes in genetic material or environmental influences, even when offspring are produced asexually.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "short",
    question: "Why is the protection of reproductive health important beyond preventing pregnancy?",
    answer: "It also helps prevent infections, maintain reproductive well-being and support informed health decisions.",
},

{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "A plant produces flowers but does not form seeds. Give two possible reasons related to reproduction.",
    answer: "The flowers may not receive suitable pollen through pollination, or fertilisation may fail even after pollination. Without successful fertilisation, the ovules generally do not develop into seeds.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "A gardener wants to produce many plants with the same desirable characteristics as a parent plant. Why might tissue culture be preferred over growing plants from seeds?",
    answer: "Tissue culture can produce many plants from a small amount of parent tissue under controlled conditions. The new plants are generally genetically similar to the parent and can retain desirable characteristics, whereas seed-grown plants may show genetic variation.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "How would the absence of pollinating insects affect plants that depend mainly on them for reproduction?",
    answer: "Fewer flowers would receive pollen, reducing the chances of fertilisation. This could lead to fewer seeds and fruits, affecting plant reproduction and the availability of food for other organisms.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "Why is the production of genetically varied offspring useful when environmental conditions change?",
    answer: "Genetic variation means that individuals have different inherited characteristics. When conditions change, some individuals may possess characteristics that help them survive and reproduce. These individuals can pass such characteristics to future generations.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "A frog releases eggs and sperm into water, while a bird lays eggs after internal fertilisation. Explain why their reproductive strategies differ.",
    answer: "Frogs generally use external fertilisation, so their gametes need water to meet. Many eggs are released because fertilisation and survival are uncertain. Birds use internal fertilisation, and their eggs have protective coverings and stored nutrients that support development outside the mother's body.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "Why is fertilisation in humans usually followed by repeated cell division before implantation?",
    answer: "The zygote must multiply to form a group of cells and develop into an early embryo. This developing structure eventually reaches the uterus, where it can attach to the uterine lining through implantation.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "Explain why the placenta is essential for the development of a human embryo.",
    answer: "The developing embryo cannot obtain oxygen and nutrients directly from the outside environment. The placenta enables the exchange of oxygen and nutrients from the mother's blood and transfers waste materials from the developing baby to the mother for removal.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "Why does menstruation occur when pregnancy has not been established?",
    answer: "If pregnancy does not occur, the uterine lining is no longer needed to support an implanted embryo. It breaks down and is shed from the body as menstrual flow.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "How can the misuse of antibiotics contribute to difficulties in treating some reproductive tract infections?",
    answer: "Incorrect or unnecessary antibiotic use can encourage antibiotic resistance in bacteria. Resistant infections may become harder to treat, so antibiotics should only be used under appropriate medical guidance.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "medium",
    question: "Why should reproductive health information be based on scientific evidence rather than myths?",
    answer: "Scientific information helps people understand reproductive processes accurately, avoid harmful misconceptions, recognise health concerns and make informed decisions. Myths can cause unnecessary fear and delay appropriate medical care.",
},

{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Compare sexual and asexual reproduction in terms of genetic variation, speed, number of parents and adaptability.",
    answer: "Asexual reproduction generally involves one parent and does not require the formation and fusion of gametes. It is often faster and can produce many offspring in a short period. The offspring are usually genetically very similar to the parent, so genetic variation is limited. Sexual reproduction involves the formation and fusion of male and female gametes. It generally requires two gametes, which may come from two different parents, and produces greater genetic variation through meiosis and fertilisation. This variation can help populations adapt to changing environmental conditions over generations.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Explain how meiosis and fertilisation work together to maintain chromosome number while producing genetic variation.",
    answer: "Meiosis reduces the chromosome number by half when reproductive cells are formed. In humans, it produces gametes containing 23 chromosomes instead of the 46 found in most body cells. Meiosis also creates different combinations of genetic material. During fertilisation, a male gamete and a female gamete fuse, restoring the diploid chromosome number of 46. Since the genetic material comes from two gametes, the resulting zygote has a unique combination of inherited information. Thus, meiosis maintains chromosome number and contributes to variation, while fertilisation restores the chromosome number.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "A flowering plant produces healthy pollen grains, but its flowers do not develop fruits. Explain the possible stages at which reproduction may have failed.",
    answer: "Fruit formation requires several successful stages. First, pollen grains must be transferred from the anther to a suitable stigma through pollination. The pollen grain must then germinate and form a pollen tube. The male gamete must reach the ovule and fuse with the female gamete during fertilisation. If pollination, pollen germination, pollen tube growth or fertilisation fails, seed formation may not occur. Since the ovary generally develops into a fruit after successful fertilisation, failure at these stages can prevent fruit development.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Explain how different adaptations in flowers improve the chances of successful pollination.",
    answer: "Flowers have structural and chemical adaptations that help pollen reach suitable stigmas. Wind-pollinated flowers often produce large amounts of light pollen, have exposed anthers and possess feathery stigmas that can trap pollen carried by air. Insect-pollinated flowers may have bright petals, scents and nectar to attract insects. Some flowers are adapted to attract birds and other animals. These adaptations increase the chances of pollen transfer and successful reproduction.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Explain why seed dispersal is important and describe how different agents help in this process.",
    answer: "Seed dispersal is the movement of seeds away from the parent plant. It reduces overcrowding and competition for sunlight, water, nutrients and space. It also helps plants spread to new areas. Wind can carry light or winged seeds, water can transport floating seeds, and animals can carry seeds attached to their bodies or disperse them after eating fruits. Some plants also have fruits that split open and release seeds.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Compare reproductive strategies in frogs, birds and mammals, explaining how fertilisation and development differ.",
    answer: "Frogs generally reproduce through external fertilisation in water. They release eggs and sperm into the environment, and the developing young often pass through a larval stage called a tadpole before becoming adults. Birds use internal fertilisation but usually lay eggs. Their embryos develop outside the mother's body, receiving nourishment from the yolk and protection from the eggshell. Most mammals use internal fertilisation, and the embryo develops inside the mother's body. In mammals such as humans, the placenta supports the exchange of nutrients, oxygen and waste materials during development.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Describe the events from ovulation to implantation in human reproduction.",
    answer: "During ovulation, a mature egg is released from an ovary and enters the oviduct. If sperm cells are present, one may fuse with the egg, usually in the oviduct, to form a zygote. The zygote undergoes repeated cell divisions while moving towards the uterus. It develops into an early embryo, which eventually attaches to the thickened uterine lining. This attachment is called implantation. After implantation, development continues with support from structures including the placenta.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Explain how the menstrual cycle prepares the female reproductive system for pregnancy and what happens if fertilisation does not occur.",
    answer: "The menstrual cycle involves changes in the ovaries and uterus. An egg matures in an ovary, and the uterine lining gradually becomes thicker and develops a rich blood supply. During ovulation, the mature egg is released into the oviduct. If fertilisation occurs, the resulting embryo may develop and implant in the uterine lining. If fertilisation and pregnancy do not occur, the thickened lining breaks down and is shed through menstruation. A new cycle then begins.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "Discuss how reproductive health education and access to healthcare can improve individual and community well-being.",
    answer: "Reproductive health education provides accurate information about puberty, reproduction, hygiene, infections and responsible health decisions. It helps people recognise myths and seek medical assistance when needed. Awareness of contraception can help prevent unintended pregnancies, while appropriate protective measures can reduce the risk of sexually transmitted infections. Access to healthcare supports early diagnosis, treatment, maternal care and safe pregnancy. Together, education and healthcare improve individual well-being and contribute to healthier communities.",
},
{
    chapter: 11,
    difficulty: "hard",
    length: "long",
    question: "A species reproduces only through asexual reproduction. Discuss one advantage and two possible limitations of this reproductive strategy.",
    answer: "One advantage is that asexual reproduction can occur quickly without needing to find a mate. It can produce many offspring in a short period and preserve successful characteristics in a stable environment. However, offspring usually have limited genetic variation, making the population potentially less adaptable to sudden environmental changes. A disease or environmental condition that affects the parent may also affect many genetically similar offspring. Therefore, limited variation can become a disadvantage when conditions change.",
},
]

// ==========================================
// INITIAL VARIABLES
// ==========================================

let filteredList = [...questionList];

let activeFilters = {
    chapter: null,
    difficulty: null,
    length: null
};

let currentQuestion = 0;
let showingAnswer = false;

// ==========================================
// HTML ELEMENTS
// ==========================================

const display = document.getElementById("display")
const ansBtn = document.getElementById("ansBtn")
const applyFiltersBtn = document.getElementById("applyFiltersBtn")
const clearFiltersBtn = document.getElementById("clearFiltersBtn")

// ==========================================
// FILTER SELECTION UI
// ==========================================

document.querySelectorAll("#filterSection p").forEach(btn => {


    btn.addEventListener("click", () => {

        btn.parentElement.querySelectorAll("p").forEach(option => {
            option.classList.toggle("active", option === btn);
        });

    });


});

// ==========================================
// FILTER FUNCTIONS
// ==========================================

function filterChapter(chapter) {
    activeFilters.chapter = chapter;
}

function filterDifficulty(difficulty) {
    activeFilters.difficulty = difficulty;
}

function filterLength(length) {
    activeFilters.length = length;
}

// ==========================================
// APPLY FILTERS
// ==========================================


function applyFilters() {
    applyFiltersBtn.style.scale = 1.1;
    clearFiltersBtn.style.scale = 1;

    filteredList = questionList.filter(question => {

        const chapterMatch =
            activeFilters.chapter === null ||
            question.chapter === activeFilters.chapter;

        const difficultyMatch =
            activeFilters.difficulty === null ||
            question.difficulty === activeFilters.difficulty;

        const lengthMatch =
            activeFilters.length === null ||
            question.length === activeFilters.length;

        return chapterMatch && difficultyMatch && lengthMatch;

    });

    currentQuestion = 0;
    showingAnswer = false;

    displayQuestion();


}

applyFiltersBtn.addEventListener("click", applyFilters);

// ==========================================
// DISPLAY QUESTIONS
// ==========================================

function displayQuestion() {
    if (filteredList.length === 0) {

        display.innerText = "No questions found!";
        ansBtn.style.display = "none";

        return;
    }

    ansBtn.style.display = "block";

    display.innerText = filteredList[currentQuestion].question;
    ansBtn.innerText = "Answer ->";


}

// ==========================================
// ANSWER & NEXT QUESTION
// ==========================================

ansBtn.addEventListener("click", () => {
    if (filteredList.length === 0) return;

    if (!showingAnswer) {

        display.innerText = filteredList[currentQuestion].answer;

        ansBtn.innerText = "Next Question ->";

        showingAnswer = true;

    }

    else {

        currentQuestion++;

        if (currentQuestion >= filteredList.length) {
            currentQuestion = 0;
        }

        showingAnswer = false;

        displayQuestion();

    }


});

// ==========================================
// CLEAR FILTERS
// ==========================================

function clearFilters() {
    activeFilters.chapter = null;
    activeFilters.difficulty = null;
    activeFilters.length = null;

    document.querySelectorAll("#filterSection p").forEach(btn => {
        btn.classList.remove("active");
    });

    applyFilters();

    clearFiltersBtn.style.scale = 1.1;
    applyFiltersBtn.style.scale = 1;
}

// ==========================================
// INITIAL DISPLAY
// ==========================================

displayQuestion();

