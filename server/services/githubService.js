const axios = require('axios');

class GitHubService {
  constructor() {
    this.token = process.env.GITHUB_TOKEN;
    this.username = process.env.GITHUB_USERNAME;
    this.baseURL = 'https://api.github.com';
  }

  async getRecentDeployments() {
    try {
      // Get user's repositories
      const reposResponse = await axios.get(`${this.baseURL}/user/repos`, {
        headers: {
          'Authorization': `token ${this.token}`,
          'Accept': 'application/vnd.github.v3+json'
        },
        params: {
          sort: 'updated',
          per_page: 10
        }
      });

      const deployments = [];

      // For each repo, get recent commits and check for deployments
      for (const repo of reposResponse.data) {
        try {
          // Get recent commits
          const commitsResponse = await axios.get(`${this.baseURL}/repos/${repo.full_name}/commits`, {
            headers: {
              'Authorization': `token ${this.token}`,
              'Accept': 'application/vnd.github.v3+json'
            },
            params: {
              per_page: 5
            }
          });

          // Check for GitHub Actions workflows (deployments)
          const workflowsResponse = await axios.get(`${this.baseURL}/repos/${repo.full_name}/actions/runs`, {
            headers: {
              'Authorization': `token ${this.token}`,
              'Accept': 'application/vnd.github.v3+json'
            },
            params: {
              per_page: 3
            }
          });

          // Process workflow runs as deployments
          for (const run of workflowsResponse.data.workflow_runs) {
            deployments.push({
              repoName: repo.name,
              repoUrl: repo.html_url,
              commitMessage: commitsResponse.data[0]?.commit.message || 'No commit message',
              status: this.mapWorkflowStatus(run.conclusion),
              deployedAt: new Date(run.updated_at),
              workflowId: run.id,
              htmlUrl: run.html_url
            });
          }
        } catch (repoError) {
          console.log(`Skipping repo ${repo.name}:`, repoError.message);
        }
      }

      return deployments.slice(0, 10); // Return latest 10 deployments
    } catch (error) {
      console.error('GitHub API Error:', error.response?.data || error.message);
      return [];
    }
  }

  mapWorkflowStatus(conclusion) {
    switch (conclusion) {
      case 'success': return 'success';
      case 'failure': return 'failed';
      case null: return 'pending';
      default: return 'failed';
    }
  }

  async getRecentCommitMessages(limit = 10) {
    try {
      const reposResponse = await axios.get(`${this.baseURL}/user/repos`, {
        headers: {
          'Authorization': `token ${this.token}`,
          'Accept': 'application/vnd.github.v3+json'
        },
        params: {
          sort: 'updated',
          per_page: 5
        }
      });

      const commitMessages = [];

      for (const repo of reposResponse.data) {
        try {
          const commitsResponse = await axios.get(`${this.baseURL}/repos/${repo.full_name}/commits`, {
            headers: {
              'Authorization': `token ${this.token}`,
              'Accept': 'application/vnd.github.v3+json'
            },
            params: {
              per_page: 3
            }
          });

          commitMessages.push(...commitsResponse.data.map(commit => commit.commit.message));
        } catch (error) {
          // Skip repos with errors
        }
      }

      return commitMessages.slice(0, limit);
    } catch (error) {
      console.error('Error fetching commit messages:', error);
      return ['Initial commit', 'Update README', 'Fix bugs'];
    }
  }
}

module.exports = GitHubService;