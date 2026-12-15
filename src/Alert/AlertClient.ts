/*
 * ---------------------------------------------------------
 * Copyright(C) Microsoft Corporation. All rights reserved.
 * ---------------------------------------------------------
 */

import { IVssRestClientOptions } from "../Common/Context";
import { RestClientBase } from "../Common/RestClientBase";
import { deserializeVssJsonObject } from "../Common/Util/Serialization";

import * as Alert from "../Alert/Alert";
import * as WebApi from "../WebApi/WebApi";

export class AlertRestClient extends RestClientBase {
    constructor(options: IVssRestClientOptions) {
        super(options);
    }

    /**
     * @param submissionId - 
     */
    public async getSarifContent(
        submissionId: number
        ): Promise<any> {

        return this.beginRequest<any>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "_apis/Alert/sarifs/download/{submissionId}",
            routeValues: {
                submissionId: submissionId
            }
        });
    }

    /**
     * @param exploitability - 
     * @param project - Project ID or project name
     * @param repository - 
     * @param alertId - 
     */
    public async createAlertExploitability(
        exploitability: Alert.AlertExploitabilityCreateRequest,
        project: string,
        repository: string,
        alertId: number
        ): Promise<Alert.AlertExploitability> {

        return this.beginRequest<Alert.AlertExploitability>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/exploitability",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            },
            body: exploitability
        });
    }

    /**
     * Gets the exploitability assessment history for an alert on a branch.
     * 
     * @param project - Project ID or project name
     * @param repository - The repository name or ID.
     * @param alertId - The alert ID.
     * @param top - The maximum number of assessments to return.
     * @param continuationToken - The continuation token from the preceding page.
     * @param ref - The canonical Git ref for the branch. If omitted, the default branch is used when the alert exists there; otherwise, the latest affected branch is used.
     */
    public async getAlertExploitability(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string,
        ref?: string
        ): Promise<Alert.AlertExploitability> {

        const queryValues: any = {
            top: top,
            continuationToken: continuationToken,
            ref: ref
        };

        return this.beginRequest<Alert.AlertExploitability>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/exploitability",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            },
            queryParams: queryValues
        });
    }

    /**
     * Get the alert jobs associated with an alert.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param alertId - The ID of the alert
     * @param top - The maximum number of jobs to return
     * @param continuationToken - If there are more jobs than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header. Use that token here to get the next page of jobs
     */
    public async getJobsForAlert(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string
        ): Promise<WebApi.PagedList<Alert.AlertJob>> {

        const queryValues: any = {
            top: top,
            continuationToken: continuationToken
        };

        return this.beginRequest<Response>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/jobs",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            },
            queryParams: queryValues,
            returnRawResponse: true
        }).then(async response => {
            const body = <WebApi.PagedList<Alert.AlertJob>>await response.text().then(deserializeVssJsonObject);
            body.continuationToken = response.headers.get("x-ms-continuationtoken");
            return body;
        });
    }

    /**
     * Get an alert.
     * 
     * @param project - Project ID or project name
     * @param alertId - ID of alert to retrieve
     * @param repository - Name or id  of a repository that alert is part of
     * @param ref - 
     * @param expand - Expand attributes of a secret alert. Possible values are \`None\` and \`ValidationFingerprint\`. Defaults to \`None\`. Be aware that if \`expand\` is set to \`ValidationFingerprint\`, the response may contain the secret in its unencrypted form. Please exercise caution when using this data.
     */
    public async getAlert(
        project: string,
        alertId: number,
        repository: string,
        ref?: string,
        expand?: Alert.ExpandOption
        ): Promise<Alert.Alert> {

        const queryValues: any = {
            ref: ref,
            expand: expand
        };

        return this.beginRequest<Alert.Alert>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository
            },
            queryParams: queryValues
        });
    }

    /**
     * Get alerts for a repository
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param top - The maximum number of alerts to return
     * @param orderBy - Must be "id" "firstSeen" "lastSeen" "fixedOn" or "severity"  Defaults to "id"
     * @param criteria - Options to limit the alerts returned
     * @param expand - 
     * @param continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header.  Use that token here to get the next page of alerts
     */
    public async getAlerts(
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        criteria?: Alert.SearchCriteria,
        expand?: Alert.AlertListExpandOption,
        continuationToken?: string
        ): Promise<WebApi.PagedList<Alert.Alert>> {

        const queryValues: any = {
            top: top,
            orderBy: orderBy,
            criteria: criteria,
            expand: expand,
            continuationToken: continuationToken
        };

        return this.beginRequest<Response>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues,
            returnRawResponse: true
        }).then(async response => {
            const body = <WebApi.PagedList<Alert.Alert>>await response.text().then(deserializeVssJsonObject);
            body.continuationToken = response.headers.get("x-ms-continuationtoken");
            return body;
        });
    }

    /**
     * Get an alert.
     * 
     * @param project - Project ID or project name
     * @param alertId - ID of alert to retrieve
     * @param repository - Name or id  of a repository that alert is part of
     * @param ref - 
     * @param expand - Expand attributes of a secret alert. Possible values are \`None\` and \`ValidationFingerprint\`. Defaults to \`None\`. Be aware that if \`expand\` is set to \`ValidationFingerprint\`, the response may contain the secret in its unencrypted form. Please exercise caution when using this data.
     */
    public async getAlertSarif(
        project: string,
        alertId: number,
        repository: string,
        ref?: string,
        expand?: Alert.ExpandOption
        ): Promise<string> {

        const queryValues: any = {
            ref: ref,
            expand: expand
        };

        return this.beginRequest<string>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository
            },
            queryParams: queryValues
        });
    }

    /**
     * Update the status of an alert
     * 
     * @param stateUpdate - The new status of the alert
     * @param project - Project ID or project name
     * @param alertId - The ID of the alert
     * @param repository - The name or ID of the repository
     */
    public async updateAlert(
        stateUpdate: Alert.AlertStateUpdate,
        project: string,
        alertId: number,
        repository: string
        ): Promise<Alert.Alert> {

        return this.beginRequest<Alert.Alert>({
            apiVersion: "7.2-preview.1",
            method: "PATCH",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository
            },
            body: stateUpdate
        });
    }

    /**
     * Get alerts by alert IDs Currently supports fetching secret alerts only.
     * 
     * @param request - Request containing alert IDs and optional alert type filter
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param includeSensitiveInformation - Applies to secret alerts only. When false (the default), the 'ValidationFingerprintJson' of each secret alert's validation fingerprints is omitted from the response. Set to true to include it; be aware that the validation fingerprint JSON may contain the unencrypted secret and other sensitive data, so exercise caution when requesting it.
     */
    public async getAlertsByIds(
        request: Alert.AlertBatchRequest,
        project: string,
        repository: string,
        includeSensitiveInformation?: boolean
        ): Promise<Alert.Alert[]> {

        const queryValues: any = {
            includeSensitiveInformation: includeSensitiveInformation
        };

        return this.beginRequest<Alert.Alert[]>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/AlertsBatch",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues,
            body: request
        });
    }

    /**
     * Batch update alert states.
     * 
     * @param request - Request containing alert state updates
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     */
    public async updateAlertsBatch(
        request: Alert.AlertBatchStateUpdateRequest,
        project: string,
        repository: string
        ): Promise<Alert.Alert[]> {

        return this.beginRequest<Alert.Alert[]>({
            apiVersion: "7.2-preview.1",
            method: "PATCH",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/AlertsBatch",
            routeValues: {
                project: project,
                repository: repository
            },
            body: request
        });
    }

    /**
     * Query alerts for a repository by metadata type linkage.
     * 
     * @param criteria - Metadata type filters to limit the alerts returned
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param top - The maximum number of alerts to return
     * @param orderBy - Must be "id" "firstSeen" "lastSeen" "fixedOn" or "severity"  Defaults to "id"
     * @param expand - Options to expand the response, e.g. returning alert counts instead of alerts
     * @param continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header.  Use that token here to get the next page of alerts
     */
    public async queryAlerts(
        criteria: Alert.AlertMetadataQueryCriteria,
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        expand?: Alert.AlertListExpandOption,
        continuationToken?: string
        ): Promise<WebApi.PagedList<Alert.Alert>> {

        const queryValues: any = {
            top: top,
            orderBy: orderBy,
            expand: expand,
            continuationToken: continuationToken
        };

        return this.beginRequest<Response>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alertsquery",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues,
            body: criteria,
            returnRawResponse: true
        }).then(async response => {
            const body = <WebApi.PagedList<Alert.Alert>>await response.text().then(deserializeVssJsonObject);
            body.continuationToken = response.headers.get("x-ms-continuationtoken");
            return body;
        });
    }

    /**
     * Returns the branches for which analysis results were submitted.
     * 
     * @param project - Project ID or project name
     * @param repository - 
     * @param alertType - The type of alert: Dependency Scanning (1), Secret (2), Code QL (3), etc.
     * @param continuationToken - A string variable that represents the branch name and is used to fetch branches that follow it in alphabetical order.
     * @param branchNameContains - A string variable used to fetch branches that contain this string anywhere in the branch name, case insensitive.
     * @param top - An int variable used to return the top k branches that satisfy the search criteria.
     * @param includePullRequestBranches - A bool variable indicating whether or not to include pull request branches.
     */
    public async getBranches(
        project: string,
        repository: string,
        alertType: Alert.AlertType,
        continuationToken?: string,
        branchNameContains?: string,
        top?: number,
        includePullRequestBranches?: boolean
        ): Promise<Alert.Branch[]> {

        const queryValues: any = {
            alertType: alertType,
            continuationToken: continuationToken,
            branchNameContains: branchNameContains,
            top: top,
            includePullRequestBranches: includePullRequestBranches
        };

        return this.beginRequest<Alert.Branch[]>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/filters/{action}",
            routeValues: {
                project: project,
                repository: repository,
                action: "Branches"
            },
            queryParams: queryValues
        });
    }

    /**
     * @param project - Project ID or project name
     * @param repository - 
     * @param alertType - 
     */
    public async getUxFilters(
        project: string,
        repository: string,
        alertType: Alert.AlertType
        ): Promise<Alert.UxFilters> {

        const queryValues: any = {
            alertType: alertType
        };

        return this.beginRequest<Alert.UxFilters>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/filters/{action}",
            routeValues: {
                project: project,
                repository: repository,
                action: "Default"
            },
            queryParams: queryValues
        });
    }

    /**
     * Records a batch of final assessment decisions.
     * 
     * @param submission - 
     * @param project - Project ID or project name
     * @param repository - 
     */
    public async submitAssessmentDecisions(
        submission: Alert.AssessmentDecisionSubmissionRequest,
        project: string,
        repository: string
        ): Promise<Alert.AssessmentDecisionSubmissionResponse> {

        return this.beginRequest<Alert.AssessmentDecisionSubmissionResponse>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/assessment/decisions",
            routeValues: {
                project: project,
                repository: repository
            },
            body: submission
        });
    }

    /**
     * Create an autofix request for the specified alert.
     * 
     * @param project - Project ID or project name
     * @param alertId - The ID of the alert to create an autofix for.
     * @param repository - The name or ID of the repository.
     * @param ref - The Git ref (e.g. refs/heads/feature/x) the autofix should target.
     */
    public async createAutofixRequest(
        project: string,
        alertId: number,
        repository: string,
        ref: string
        ): Promise<Alert.AutofixRequest> {

        const queryValues: any = {
            ref: ref
        };

        return this.beginRequest<Alert.AutofixRequest>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/Autofix/{action}",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository,
                action: "Default"
            },
            queryParams: queryValues
        });
    }

    /**
     * Get all autofix requests for the specified alert.
     * 
     * @param project - Project ID or project name
     * @param alertId - The ID of the alert.
     * @param repository - The name or ID of the repository.
     * @param ref - The Git ref (e.g. refs/heads/feature/x) the autofix should target.
     */
    public async getAutofixRequestsByAlertId(
        project: string,
        alertId: number,
        repository: string,
        ref: string
        ): Promise<Alert.AutofixRequest[]> {

        const queryValues: any = {
            ref: ref
        };

        return this.beginRequest<Alert.AutofixRequest[]>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/Autofix/{action}",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository,
                action: "Default"
            },
            queryParams: queryValues
        });
    }

    /**
     * Receives a callback from the autofix pipeline with the outcome of the run. Idempotent: repeated calls for a request already in a terminal state return 200 without changes.
     * 
     * @param callbackRequest - The callback payload containing requestId, status, and optional pullRequestId.
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository.
     */
    public async autofixCallback(
        callbackRequest: Alert.AutofixCallbackRequest,
        project: string,
        repository: string
        ): Promise<void> {

        return this.beginRequest<void>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/autofix/callback",
            routeValues: {
                project: project,
                repository: repository
            },
            body: callbackRequest
        });
    }

    /**
     * Get Draft alerts for a repository.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param top - The maximum number of alerts to return
     * @param orderBy - Must be "id", "firstSeen", "lastSeen", "fixedOn", or "severity". Defaults to "id". When triageState is provided, only "id" is supported.
     * @param continuationToken - If there are more alerts than can be returned, a continuation token is placed in the "x-ms-continuationtoken" header. Use that token here to get the next page of alerts
     * @param sarifSubmissionId - If provided, only return Draft AI Code alerts represented by this SARIF submission
     * @param triageState - If provided, only return Draft AI Code alert-branch instances in this triage workflow state
     * @param ref - If provided, only return Draft AI Code alerts found on this branch (for example "refs/heads/feature" or "feature"). When omitted, only default-branch alerts are returned unless sarifSubmissionId or triageState is provided. Returns 404 if the branch does not exist.
     * @param alertIds - If provided, only return Draft AI Code alerts with these IDs. Requires ref. A maximum of 100 positive IDs can be provided.
     */
    public async getDraftAlerts(
        project: string,
        repository: string,
        top?: number,
        orderBy?: string,
        continuationToken?: string,
        sarifSubmissionId?: number,
        triageState?: string,
        ref?: string,
        alertIds?: number[]
        ): Promise<WebApi.PagedList<Alert.DraftAlert>> {

        const queryValues: any = {
            top: top,
            orderBy: orderBy,
            continuationToken: continuationToken,
            sarifSubmissionId: sarifSubmissionId,
            triageState: triageState,
            ref: ref,
            alertIds: alertIds && alertIds.join(",")
        };

        return this.beginRequest<Response>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/draftAlerts",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues,
            returnRawResponse: true
        }).then(async response => {
            const body = <WebApi.PagedList<Alert.DraftAlert>>await response.text().then(deserializeVssJsonObject);
            body.continuationToken = response.headers.get("x-ms-continuationtoken");
            return body;
        });
    }

    /**
     * Downloads an evidence file. Either redirects (302) to a short-lived storage URL, or streams the file without file-sized buffers. Streamed responses are always application/octet-stream with attachment disposition so browsers never render them.
     * 
     * @param project - Project ID or project name
     * @param repository - 
     * @param evidenceId - 
     */
    public async downloadEvidence(
        project: string,
        repository: string,
        evidenceId: string
        ): Promise<ArrayBuffer> {

        return this.beginRequest<ArrayBuffer>({
            apiVersion: "7.2-preview.1",
            httpResponseType: "application/octet-stream",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/evidence/{evidenceId}",
            routeValues: {
                project: project,
                repository: repository,
                evidenceId: evidenceId
            }
        });
    }

    /**
     * Uploads raw application/octet-stream evidence with a required Content-Length of at most 100 MiB and a file name of at most 255 characters. Returns the evidence ID and its download URL.
     * 
     * @param content - Content to upload
     * @param project - Project ID or project name
     * @param repository - 
     * @param fileName - 
     */
    public async uploadEvidence(
        content: any,
        project: string,
        repository: string,
        fileName: string
        ): Promise<Alert.Evidence> {

        const queryValues: any = {
            fileName: fileName
        };

        return this.beginRequest<Alert.Evidence>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/evidence/{evidenceId}",
            routeValues: {
                project: project,
                repository: repository
            },
            customHeaders: {
                "Content-Type": "application/octet-stream",
            },
            queryParams: queryValues,
            body: content,
            isRawData: true
        });
    }

    /**
     * Upload a SARIF to GitHub Code Scanning via a GitOps app.
     * 
     * @param content - Content to upload
     * @param project - Project ID or project name
     * @param hostname - The GitHub hostname (e.g., github.com or microsoft.ghe.com)
     * @param owner - The GitHub repository owner (organization or user)
     * @param repo - The GitHub repository name
     */
    public async uploadSarifToGitHub(
        content: string,
        project: string,
        hostname: string,
        owner: string,
        repo: string
        ): Promise<string> {

        return this.beginRequest<string>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/github/{hostname}/{owner}/{repo}/sarifs",
            routeValues: {
                project: project,
                hostname: hostname,
                owner: owner,
                repo: repo
            },
            customHeaders: {
                "Content-Type": "application/octet-stream",
            },
            body: content
        });
    }

    /**
     * Get instances of an alert on a branch specified with \@ref. If \@ref is not provided, return instances of an alert on default branch(if the alert exist in default branch) or latest affected branch.
     * 
     * @param project - Project ID or project name
     * @param alertId - ID of alert to retrieve
     * @param repository - Name or id of a repository that alert is part of
     * @param ref - 
     */
    public async getAlertInstances(
        project: string,
        alertId: number,
        repository: string,
        ref?: string
        ): Promise<Alert.AlertAnalysisInstance[]> {

        const queryValues: any = {
            ref: ref
        };

        return this.beginRequest<Alert.AlertAnalysisInstance[]>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/Instances",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository
            },
            queryParams: queryValues
        });
    }

    /**
     * Create an alert job.
     * 
     * @param body - 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     */
    public async createJob(
        body: any,
        project: string,
        repository: string
        ): Promise<Alert.AlertJob> {

        return this.beginRequest<Alert.AlertJob>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/jobs/{jobId}",
            routeValues: {
                project: project,
                repository: repository
            },
            body: body
        });
    }

    /**
     * Get an alert job by ID.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param jobId - The provider-assigned job identifier
     */
    public async getJob(
        project: string,
        repository: string,
        jobId: string
        ): Promise<Alert.AlertJob> {

        return this.beginRequest<Alert.AlertJob>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/jobs/{jobId}",
            routeValues: {
                project: project,
                repository: repository,
                jobId: jobId
            }
        });
    }

    /**
     * Update an alert job.
     * 
     * @param patch - The patch describing the fields to update
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository
     * @param jobId - The provider-assigned job identifier
     */
    public async updateJob(
        patch: any,
        project: string,
        repository: string,
        jobId: string
        ): Promise<Alert.AlertJob> {

        return this.beginRequest<Alert.AlertJob>({
            apiVersion: "7.2-preview.1",
            method: "PATCH",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/jobs/{jobId}",
            routeValues: {
                project: project,
                repository: repository,
                jobId: jobId
            },
            body: patch
        });
    }

    /**
     * Create legal review. This creates the legal review associated with the alert. It include the review work item url.
     * 
     * @param project - Project ID or project name
     * @param repository - Name or id  of a repository for the legal alert
     * @param alertId - Advance Security alert id of the legal alert to get the legal review
     * @param ref - 
     */
    public async createLegalReview(
        project: string,
        repository: string,
        alertId: number,
        ref?: string
        ): Promise<Alert.LegalReview> {

        const queryValues: any = {
            alertId: alertId,
            ref: ref
        };

        return this.beginRequest<Alert.LegalReview>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/Metadata",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues
        });
    }

    /**
     * Update alert metadata associations.
     * 
     * @param alertsMetadata - A list of metadata to associate with alerts.
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository.
     */
    public async updateAlertsMetadata(
        alertsMetadata: Alert.AlertMetadata[],
        project: string,
        repository: string
        ): Promise<Alert.AlertMetadataChange[]> {

        return this.beginRequest<Alert.AlertMetadataChange[]>({
            apiVersion: "7.2-preview.1",
            method: "PATCH",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/Metadata",
            routeValues: {
                project: project,
                repository: repository
            },
            body: alertsMetadata
        });
    }

    /**
     * Get an alert metadata.
     * 
     * @param project - Project ID or project name
     * @param alertId - ID of alert to retrieve
     * @param repository - Name or id  of a repository that alert is part of
     */
    public async getAlertMetadata(
        project: string,
        alertId: number,
        repository: string
        ): Promise<Alert.AlertMetadata> {

        return this.beginRequest<Alert.AlertMetadata>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/metadata",
            routeValues: {
                project: project,
                alertId: alertId,
                repository: repository
            }
        });
    }

    /**
     * Get alerts metadata.
     * 
     * @param alertMetadataBatchRequest - 
     * @param project - Project ID or project name
     * @param repository - Name or id  of a repository that alert is part of
     */
    public async getAlertMetadataBatch(
        alertMetadataBatchRequest: Alert.AlertMetadataBatchRequest,
        project: string,
        repository: string
        ): Promise<Alert.AlertMetadata[]> {

        return this.beginRequest<Alert.AlertMetadata[]>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/MetadataBatch",
            routeValues: {
                project: project,
                repository: repository
            },
            body: alertMetadataBatchRequest
        });
    }

    /**
     * Get alerts by their IDs at the organization level. Only retruns alerts that the user has permission to view. Only returns alerts of sku plans that are enabled.
     * 
     * @param alertIds - List of alert IDs to retrieve
     */
    public async getOrgLevelAlertsByIds(
        alertIds: number[]
        ): Promise<Alert.Alert[]> {

        const queryValues: any = {
            alertIds: alertIds && alertIds.join(",")
        };

        return this.beginRequest<Alert.Alert[]>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "_apis/Alert/alerts",
            queryParams: queryValues
        });
    }

    /**
     * Soft-deletes analysis data for all pipelines in a repository, cleaning up the associated Advanced Security alerts.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository.
     */
    public async deleteAllPipelineAnalyses(
        project: string,
        repository: string
        ): Promise<void> {

        return this.beginRequest<void>({
            apiVersion: "7.2-preview.1",
            method: "DELETE",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/pipelineAnalyses",
            routeValues: {
                project: project,
                repository: repository
            }
        });
    }

    /**
     * Soft-deletes analysis data for a specific pipeline, cleaning up the associated Advanced Security alerts.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository.
     * @param adoPipelineId - The ID of the ADO pipeline whose analysis data should be cleaned up.
     */
    public async deletePipelineAnalysis(
        project: string,
        repository: string,
        adoPipelineId: number
        ): Promise<void> {

        return this.beginRequest<void>({
            apiVersion: "7.2-preview.1",
            method: "DELETE",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/pipelineAnalysis/{adoPipelineId}",
            routeValues: {
                project: project,
                repository: repository,
                adoPipelineId: adoPipelineId
            }
        });
    }

    /**
     * Export alerts as a single SARIF file
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of a repository
     * @param alertIds - List of alert IDs to export
     * @param branchName - The branch name of the target alerts. If not specified, the default branch will be used.
     */
    public async exportSarif(
        project: string,
        repository: string,
        alertIds: number[],
        branchName?: string
        ): Promise<any> {

        const queryValues: any = {
            alertIds: alertIds,
            branchName: branchName
        };

        return this.beginRequest<any>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/sarifs",
            routeValues: {
                project: project,
                repository: repository
            },
            queryParams: queryValues
        });
    }

    /**
     * Upload a Sarif containing security alerts
     * 
     * @param content - Content to upload
     * @param project - Project ID or project name
     * @param repository - The name or ID of a repository
     * @param notificationFlag - Header to signal that this is a progress notification
     */
    public async uploadSarif(
        content: string,
        project: string,
        repository: string,
        notificationFlag?: String
        ): Promise<number> {

        return this.beginRequest<number>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/sarifs",
            routeValues: {
                project: project,
                repository: repository
            },
            customHeaders: {
                "Content-Type": "application/octet-stream",
                "X-AdvSec-NotificationSarif": notificationFlag,
            },
            body: content
        });
    }

    /**
     * Get the status of the Sarif processing job
     * 
     * @param sarifId - Sarif ID returned when the Sarif was uploaded
     */
    public async getSarif(
        sarifId: number
        ): Promise<Alert.SarifUploadStatus> {

        return this.beginRequest<Alert.SarifUploadStatus>({
            apiVersion: "7.2-preview.2",
            routeTemplate: "_apis/Alert/Sarifs/{sarifId}",
            routeValues: {
                sarifId: sarifId
            }
        });
    }

    /**
     * Upload a Sarif file at the organization level
     * 
     * @param content - Content to upload
     */
    public async uploadOrgSarif(
        content: string
        ): Promise<number> {

        return this.beginRequest<number>({
            apiVersion: "7.2-preview.2",
            method: "POST",
            routeTemplate: "_apis/Alert/Sarifs/{sarifId}",
            customHeaders: {
                "Content-Type": "application/octet-stream",
            },
            body: content
        });
    }

    /**
     * Gets the full triage assessment from one provider (for example SIFT, Argus or LLM) for an alert.
     * 
     * @param project - Project ID or project name
     * @param repository - The repository name or ID.
     * @param alertId - The alert ID.
     * @param alertAssessmentId - The service-generated assessment ID returned by the list operation.
     * @param ref - The canonical Git ref for the branch that holds the assessment.
     */
    public async getAlertAssessment(
        project: string,
        repository: string,
        alertId: number,
        alertAssessmentId: number,
        ref: string
        ): Promise<Alert.AssessmentDetail> {

        const queryValues: any = {
            ref: ref
        };

        return this.beginRequest<Alert.AssessmentDetail>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/assessments/{alertAssessmentId}",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId,
                alertAssessmentId: alertAssessmentId
            },
            queryParams: queryValues
        });
    }

    /**
     * Lists the triage assessments stored for an alert, newest first. Use a returned alert assessment ID and Git ref to get the full assessment.
     * 
     * @param project - Project ID or project name
     * @param repository - The repository name or ID.
     * @param alertId - The alert ID.
     * @param top - The maximum number of assessments to return. Defaults to 50; the maximum is 200.
     * @param continuationToken - The token from the "x-ms-continuationtoken" header of the preceding page.
     */
    public async getAlertAssessments(
        project: string,
        repository: string,
        alertId: number,
        top?: number,
        continuationToken?: string
        ): Promise<Alert.AssessmentList> {

        const queryValues: any = {
            top: top,
            continuationToken: continuationToken
        };

        return this.beginRequest<Alert.AssessmentList>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/assessments/{alertAssessmentId}",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            },
            queryParams: queryValues
        });
    }

    /**
     * Durably admits a batch of provider-neutral triage assessments.
     * 
     * @param submission - The triage signal submission to admit.
     * @param project - Project ID or project name
     * @param repository - The name or ID of the repository.
     */
    public async submitTriageSignals(
        submission: Alert.TriageSignalSubmissionRequest,
        project: string,
        repository: string
        ): Promise<Alert.TriageSignalSubmissionResponse> {

        return this.beginRequest<Alert.TriageSignalSubmissionResponse>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/triage/signals",
            routeValues: {
                project: project,
                repository: repository
            },
            body: submission
        });
    }

    /**
     * Get the validity details for an alert.
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of a repository
     * @param alertId - The ID of the alert
     */
    public async getValidityData(
        project: string,
        repository: string,
        alertId: number
        ): Promise<Alert.ValidationRequestInfo> {

        return this.beginRequest<Alert.ValidationRequestInfo>({
            apiVersion: "7.2-preview.1",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/Validate",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            }
        });
    }

    /**
     * Initiate the validation process for a given alert
     * 
     * @param project - Project ID or project name
     * @param repository - The name or ID of a repository
     * @param alertId - The ID of the alert
     */
    public async initiateValidation(
        project: string,
        repository: string,
        alertId: number
        ): Promise<Alert.AlertValidationRequestStatus> {

        return this.beginRequest<Alert.AlertValidationRequestStatus>({
            apiVersion: "7.2-preview.1",
            method: "POST",
            routeTemplate: "{project}/_apis/Alert/repositories/{repository}/alerts/{alertId}/Validate",
            routeValues: {
                project: project,
                repository: repository,
                alertId: alertId
            }
        });
    }

}
