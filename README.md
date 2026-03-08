# Zero Downtime Kubernetes Deployment Demo

## 1. Introduction

This project demonstrates **zero downtime Kubernetes deployments** using three different strategies:

- Blue-Green Deployment
- Rolling Update
- Canary Deployment

These strategies ensure that application updates do not interrupt users.

## 2. Tools Used

The following tools and technologies were used to build and deploy the project:

- **Node.js**
- **Express.js**
- **Docker**
- **Docker Hub**
- **Kubernetes**
- **Argo Rollouts**

---

## 3. Application Overview

A simple web application was created that:

- Displays the **current application version**
- Provides a **health check endpoint**

### Endpoint

```
/health
```

This endpoint is used by Kubernetes to verify that the application is healthy before routing traffic to it.

---

## 4. Dockerization

The application was containerized using **Docker**.

The image was pushed to **Docker Hub** using the following tags:

- `v1`
- `v2`
- `latest`

Example image:

```
biwass101/zero-downtime-demo
````

---

## 5. Blue-Green Deployment

Two separate deployments were created:

- **Blue Deployment** → Version 1
- **Green Deployment** → Version 2

A Kubernetes **Service** initially routed traffic to the **Blue Deployment**.

After verifying that the **Green Deployment** was running correctly, the Service selector was updated to route traffic to the **Green Deployment**.

### Zero Downtime

Because the Green Pods were already running and healthy before switching traffic, users experienced **no service interruption**.

---

## 6. Rolling Update

A standard Kubernetes **Deployment** was configured with the following strategy:


- maxSurge: 1
- maxUnavailable: 0


This configuration allows:

* One additional pod to be created during the update
* Old pods to be terminated only after new pods become ready

### Zero Downtime

The Service always had **healthy Pods available**, ensuring uninterrupted access for users.

---

## 7. Canary Deployment

For the Canary deployment strategy, **Argo Rollouts** was used.

Traffic was gradually shifted to the new version in stages instead of switching everything at once.

Example rollout steps:

1. Deploy a small percentage of traffic to the new version
2. Monitor system health
3. Gradually increase traffic
4. Fully switch traffic if the deployment is stable

### Zero Downtime

Traffic moved **incrementally**, while healthy pods from the previous version remained available.

---

## 8. Conclusion

This project successfully demonstrated how Kubernetes deployment strategies can update applications **without causing downtime**.

The following deployment strategies were implemented:

* **Blue-Green Deployment**
* **Rolling Update**
* **Canary Deployment (Argo Rollouts)**

These techniques are essential for modern **DevOps and cloud-native application deployments**.
