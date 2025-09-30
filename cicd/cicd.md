This workflow will:
1.	Build your Spring Boot app using Maven
2.	Build and push the Docker image to AWS ECR
3.	Update kubeconfig and deploy to AWS EKS using Helm

⸻

🛡️ Don’t forget:

You’ll need to add these to your GitHub repo → Settings → Secrets:
•	AWS_ACCESS_KEY_ID
•	AWS_SECRET_ACCESS_KEY
•	AWS_ACCOUNT_ID (12-digit number)
