(function() {
            const STORAGE_KEY = 'compostingProgress';

            // total steps
            const totalSteps = 5;
            document.getElementById('totalSteps').innerText = totalSteps;

            // get checkboxes
            const stepCheckboxes = document.querySelectorAll('.step-check input[type="checkbox"]');
            const resetBtn = document.getElementById('resetBtn');
            const completedSpan = document.getElementById('completedSteps');
            const progressFill = document.getElementById('progressFill');
            const progressMessage = document.getElementById('progressMessage');

            // load saved progress
            function loadProgress() {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (saved) {
                    try {
                        const completed = JSON.parse(saved);
                        stepCheckboxes.forEach(cb => {
                            const step = cb.dataset.step;
                            if (completed.includes(step)) {
                                cb.checked = true;
                            } else {
                                cb.checked = false;
                            }
                        });
                    } catch (e) {
                        // ignore
                    }
                }
                updateProgress();
            }

            // save progress
            function saveProgress() {
                const completed = [];
                stepCheckboxes.forEach(cb => {
                    if (cb.checked) {
                        completed.push(cb.dataset.step);
                    }
                });
                localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
            }

            // update progress bar and message
            function updateProgress() {
                let completedCount = 0;
                stepCheckboxes.forEach(cb => {
                    if (cb.checked) completedCount++;
                });
                const percent = totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100);
                completedSpan.innerText = completedCount;
                progressFill.style.width = percent + '%';

                // friendly message
                if (completedCount === 0) progressMessage.innerText = 'getting started';
                else if (completedCount < 3) progressMessage.innerText = 'making progress';
                else if (completedCount < 5) progressMessage.innerText = 'almost there';
                else progressMessage.innerText = 'composting champion!';
            }

            // handle checkbox change
            function handleCheckboxChange(e) {
                saveProgress();
                updateProgress();
            }

            // reset all checkboxes
            function resetProgress() {
                stepCheckboxes.forEach(cb => cb.checked = false);
                saveProgress();
                updateProgress();
            }

            // attach listeners
            stepCheckboxes.forEach(cb => {
                cb.addEventListener('change', handleCheckboxChange);
            });

            resetBtn.addEventListener('click', resetProgress);

            // initial load
            loadProgress();
        })();