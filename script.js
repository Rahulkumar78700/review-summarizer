// Review Summarizer JavaScript

class ReviewSummarizer {
    constructor() {
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.articleUrlInput = document.getElementById('articleUrl');
        this.analyzeBtn = document.getElementById('analyzeBtn');
        this.loadingSection = document.getElementById('loadingSection');
        this.resultsSection = document.getElementById('resultsSection');
        this.productTitle = document.getElementById('productTitle');
        this.overallRating = document.getElementById('overallRating');
        this.newAnalysisBtn = document.getElementById('newAnalysisBtn');
        this.shareBtn = document.getElementById('shareBtn');
    }

    bindEvents() {
        this.analyzeBtn.addEventListener('click', () => this.analyzeReviews());
        this.newAnalysisBtn.addEventListener('click', () => this.resetForm());
        this.shareBtn.addEventListener('click', () => this.shareResults());
        
        // Allow Enter key to trigger analysis
        this.articleUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.analyzeReviews();
            }
        });
    }

    async analyzeReviews() {
        const url = this.articleUrlInput.value.trim();
        
        if (!url) {
            this.showError('Please enter a valid URL');
            return;
        }

        if (!this.isValidUrl(url)) {
            this.showError('Please enter a valid URL format');
            return;
        }

        this.showLoading();
        
        try {
            // Simulate API call delay
            await this.delay(3000);
            
            // Generate mock analysis data
            const analysisData = this.generateMockAnalysis(url);
            this.displayResults(analysisData);
            
        } catch (error) {
            this.showError('Failed to analyze reviews. Please try again.');
            console.error('Analysis error:', error);
        }
    }

    showLoading() {
        this.loadingSection.classList.remove('hidden');
        this.resultsSection.classList.add('hidden');
        this.analyzeBtn.disabled = true;
        this.analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    }

    displayResults(data) {
        this.loadingSection.classList.add('hidden');
        this.resultsSection.classList.remove('hidden');
        
        // Update product title
        this.productTitle.textContent = data.productName;
        
        // Update overall rating
        this.overallRating.textContent = data.overallRating;
        this.updateStars(document.querySelector('.overall-rating .stars'), data.overallRating);
        
        // Update platform ratings
        this.updatePlatformRatings(data.platforms);
        
        // Update review summary
        this.updateReviewSummary(data.summary);
        
        // Reset button
        this.analyzeBtn.disabled = false;
        this.analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze Reviews';
    }

    updatePlatformRatings(platforms) {
        const platformCards = document.querySelectorAll('.platform-card');
        const platformData = [
            { name: 'Amazon', icon: 'fab fa-amazon', data: platforms.amazon },
            { name: 'eBay', icon: 'fas fa-store', data: platforms.ebay },
            { name: 'Walmart', icon: 'fas fa-shopping-cart', data: platforms.walmart },
            { name: 'Other Sites', icon: 'fas fa-globe', data: platforms.other }
        ];

        platformCards.forEach((card, index) => {
            const platform = platformData[index];
            const rating = card.querySelector('.rating');
            const stars = card.querySelector('.stars');
            const reviewCount = card.querySelector('.review-count');
            
            rating.textContent = platform.data.rating;
            reviewCount.textContent = `${platform.data.reviewCount} reviews`;
            this.updateStars(stars, platform.data.rating);
        });
    }

    updateStars(starsElement, rating) {
        const stars = starsElement.querySelectorAll('i');
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        
        stars.forEach((star, index) => {
            star.className = 'far fa-star';
            if (index < fullStars) {
                star.className = 'fas fa-star';
            } else if (index === fullStars && hasHalfStar) {
                star.className = 'fas fa-star-half-alt';
            }
        });
    }

    updateReviewSummary(summary) {
        // Update pros
        const prosList = document.querySelector('.pros ul');
        prosList.innerHTML = '';
        summary.pros.forEach(pro => {
            const li = document.createElement('li');
            li.textContent = pro;
            prosList.appendChild(li);
        });

        // Update cons
        const consList = document.querySelector('.cons ul');
        consList.innerHTML = '';
        summary.cons.forEach(con => {
            const li = document.createElement('li');
            li.textContent = con;
            consList.appendChild(li);
        });

        // Update insights
        const insights = document.querySelectorAll('.insight-value');
        insights[0].textContent = summary.insights.mostCommonPraise;
        insights[1].textContent = summary.insights.mostCommonConcern;
        insights[2].textContent = summary.insights.recommendationRate;
    }

    generateMockAnalysis(url) {
        // Extract product name from URL (simplified)
        const productName = this.extractProductName(url);
        
        // Generate realistic mock data
        const baseRating = 3.5 + Math.random() * 1.5; // 3.5 to 5.0
        
        return {
            productName: productName,
            overallRating: baseRating.toFixed(1),
            platforms: {
                amazon: {
                    rating: (baseRating + (Math.random() - 0.5) * 0.4).toFixed(1),
                    reviewCount: Math.floor(Math.random() * 500) + 200
                },
                ebay: {
                    rating: (baseRating + (Math.random() - 0.5) * 0.4).toFixed(1),
                    reviewCount: Math.floor(Math.random() * 300) + 100
                },
                walmart: {
                    rating: (baseRating + (Math.random() - 0.5) * 0.4).toFixed(1),
                    reviewCount: Math.floor(Math.random() * 200) + 50
                },
                other: {
                    rating: (baseRating + (Math.random() - 0.5) * 0.4).toFixed(1),
                    reviewCount: Math.floor(Math.random() * 400) + 150
                }
            },
            summary: {
                pros: [
                    'High quality materials and construction',
                    'Fast and reliable shipping',
                    'Good value for the price',
                    'Easy to use and setup',
                    'Excellent customer service'
                ].slice(0, Math.floor(Math.random() * 3) + 3),
                cons: [
                    'Packaging could be improved',
                    'Some users report durability issues',
                    'Instructions could be clearer',
                    'Limited color options'
                ].slice(0, Math.floor(Math.random() * 2) + 1),
                insights: {
                    mostCommonPraise: ['Quality', 'Value', 'Shipping', 'Ease of use'][Math.floor(Math.random() * 4)],
                    mostCommonConcern: ['Packaging', 'Durability', 'Instructions', 'Color options'][Math.floor(Math.random() * 4)],
                    recommendationRate: `${Math.floor(Math.random() * 20) + 75}%`
                }
            }
        };
    }

    extractProductName(url) {
        // Simple product name extraction
        const urlParts = url.split('/');
        const lastPart = urlParts[urlParts.length - 1];
        
        // Remove common URL parameters and decode
        const cleanName = lastPart
            .split('?')[0]
            .split('#')[0]
            .replace(/[-_]/g, ' ')
            .replace(/\d+/g, '')
            .trim();
        
        return cleanName || 'Product Analysis';
    }

    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    showError(message) {
        // Create or update error message
        let errorDiv = document.querySelector('.error-message');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = `
                background: #dc3545;
                color: white;
                padding: 15px;
                border-radius: 10px;
                margin: 20px 0;
                text-align: center;
                animation: fadeInUp 0.3s ease;
            `;
            document.querySelector('.input-section').appendChild(errorDiv);
        }
        
        errorDiv.textContent = message;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    resetForm() {
        this.articleUrlInput.value = '';
        this.resultsSection.classList.add('hidden');
        this.loadingSection.classList.add('hidden');
        this.articleUrlInput.focus();
    }

    shareResults() {
        const productName = this.productTitle.textContent;
        const rating = this.overallRating.textContent;
        const shareText = `Check out this product analysis: ${productName} - ${rating}⭐ rating based on reviews from multiple platforms!`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Product Review Analysis',
                text: shareText,
                url: window.location.href
            });
        } else {
            // Fallback to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                this.showSuccess('Results copied to clipboard!');
            }).catch(() => {
                this.showError('Unable to share results');
            });
        }
    }

    showSuccess(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: #28a745;
            color: white;
            padding: 15px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: center;
            animation: fadeInUp 0.3s ease;
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
        `;
        successDiv.textContent = message;
        document.body.appendChild(successDiv);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 3000);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ReviewSummarizer();
});

// Add some demo functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add demo URLs for quick testing
    const demoUrls = [
        'https://amazon.com/dp/B08N5WRWNW',
        'https://ebay.com/itm/123456789',
        'https://walmart.com/ip/987654321'
    ];
    
    // Add demo button (optional)
    const demoBtn = document.createElement('button');
    demoBtn.innerHTML = '<i class="fas fa-flask"></i> Try Demo';
    demoBtn.className = 'demo-btn';
    demoBtn.style.cssText = `
        background: #17a2b8;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 8px;
        margin-left: 10px;
        cursor: pointer;
        font-size: 0.9rem;
    `;
    
    demoBtn.addEventListener('click', () => {
        const randomUrl = demoUrls[Math.floor(Math.random() * demoUrls.length)];
        document.getElementById('articleUrl').value = randomUrl;
    });
    
    document.querySelector('.input-container').appendChild(demoBtn);
});

