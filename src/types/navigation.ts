export type RepoParams = {
  owner: string;
  name: string;
};

export type CommitParams = {
  sha: string;
};

export type PullParams = {
  number: string;
};

export type IssueParams = {
  number: string;
};

export type FileParams = {
  owner: string;
  name: string;
  path: string;
  branch: string;
};
