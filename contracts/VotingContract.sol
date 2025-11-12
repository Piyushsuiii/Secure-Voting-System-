// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SecureVoting {
    struct Election {
        uint256 id;
        string name;
        string[] candidates;
        uint256 startTime;
        uint256 endTime;
        bool active;
        mapping(address => bool) hasVoted;
        mapping(uint256 => uint256) votes; // candidateIndex => voteCount
        address[] voters;
    }
    
    struct Vote {
        uint256 electionId;
        uint256 candidateIndex;
        address voter;
        uint256 timestamp;
        bytes32 voteHash;
    }
    
    address public admin;
    uint256 public electionCounter;
    
    mapping(uint256 => Election) public elections;
    mapping(address => bool) public authorizedVoters;
    mapping(bytes32 => Vote) public votes;
    
    event ElectionCreated(uint256 indexed electionId, string name, uint256 startTime, uint256 endTime);
    event VoteCast(uint256 indexed electionId, address indexed voter, bytes32 voteHash, uint256 timestamp);
    event VoterAuthorized(address indexed voter);
    event ElectionEnded(uint256 indexed electionId);
    
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }
    
    modifier onlyAuthorizedVoter() {
        require(authorizedVoters[msg.sender], "Not authorized to vote");
        _;
    }
    
    modifier electionExists(uint256 _electionId) {
        require(_electionId < electionCounter, "Election does not exist");
        _;
    }
    
    modifier electionActive(uint256 _electionId) {
        Election storage election = elections[_electionId];
        require(election.active, "Election is not active");
        require(block.timestamp >= election.startTime, "Election has not started");
        require(block.timestamp <= election.endTime, "Election has ended");
        _;
    }
    
    constructor() {
        admin = msg.sender;
        electionCounter = 0;
    }
    
    function createElection(
        string memory _name,
        string[] memory _candidates,
        uint256 _startTime,
        uint256 _endTime
    ) public onlyAdmin returns (uint256) {
        require(_startTime < _endTime, "Invalid election time period");
        require(_candidates.length >= 2, "At least 2 candidates required");
        
        uint256 electionId = electionCounter++;
        Election storage newElection = elections[electionId];
        
        newElection.id = electionId;
        newElection.name = _name;
        newElection.candidates = _candidates;
        newElection.startTime = _startTime;
        newElection.endTime = _endTime;
        newElection.active = true;
        
        emit ElectionCreated(electionId, _name, _startTime, _endTime);
        return electionId;
    }
    
    function authorizeVoter(address _voter) public onlyAdmin {
        authorizedVoters[_voter] = true;
        emit VoterAuthorized(_voter);
    }
    
    function authorizeMultipleVoters(address[] memory _voters) public onlyAdmin {
        for (uint256 i = 0; i < _voters.length; i++) {
            authorizedVoters[_voters[i]] = true;
            emit VoterAuthorized(_voters[i]);
        }
    }
    
    function castVote(uint256 _electionId, uint256 _candidateIndex) 
        public 
        onlyAuthorizedVoter 
        electionExists(_electionId) 
        electionActive(_electionId) 
        returns (bytes32) 
    {
        Election storage election = elections[_electionId];
        
        require(!election.hasVoted[msg.sender], "Already voted in this election");
        require(_candidateIndex < election.candidates.length, "Invalid candidate");
        
        // Mark voter as having voted
        election.hasVoted[msg.sender] = true;
        election.voters.push(msg.sender);
        
        // Increment vote count
        election.votes[_candidateIndex]++;
        
        // Create vote hash for verification
        bytes32 voteHash = keccak256(
            abi.encodePacked(
                _electionId,
                _candidateIndex,
                msg.sender,
                block.timestamp,
                block.number
            )
        );
        
        // Store vote details
        votes[voteHash] = Vote({
            electionId: _electionId,
            candidateIndex: _candidateIndex,
            voter: msg.sender,
            timestamp: block.timestamp,
            voteHash: voteHash
        });
        
        emit VoteCast(_electionId, msg.sender, voteHash, block.timestamp);
        return voteHash;
    }
    
    function endElection(uint256 _electionId) public onlyAdmin electionExists(_electionId) {
        elections[_electionId].active = false;
        emit ElectionEnded(_electionId);
    }
    
    function getElectionResults(uint256 _electionId) 
        public 
        view 
        electionExists(_electionId) 
        returns (string[] memory candidates, uint256[] memory voteCounts, uint256 totalVotes) 
    {
        Election storage election = elections[_electionId];
        
        candidates = election.candidates;
        voteCounts = new uint256[](candidates.length);
        totalVotes = 0;
        
        for (uint256 i = 0; i < candidates.length; i++) {
            voteCounts[i] = election.votes[i];
            totalVotes += voteCounts[i];
        }
    }
    
    function verifyVote(bytes32 _voteHash) 
        public 
        view 
        returns (bool exists, uint256 electionId, string memory candidate, uint256 timestamp) 
    {
        Vote storage vote = votes[_voteHash];
        
        if (vote.voter == address(0)) {
            return (false, 0, "", 0);
        }
        
        Election storage election = elections[vote.electionId];
        
        return (
            true,
            vote.electionId,
            election.candidates[vote.candidateIndex],
            vote.timestamp
        );
    }
    
    function hasVoted(uint256 _electionId, address _voter) 
        public 
        view 
        electionExists(_electionId) 
        returns (bool) 
    {
        return elections[_electionId].hasVoted[_voter];
    }
    
    function getElectionInfo(uint256 _electionId) 
        public 
        view 
        electionExists(_electionId) 
        returns (
            string memory name,
            string[] memory candidates,
            uint256 startTime,
            uint256 endTime,
            bool active,
            uint256 voterCount
        ) 
    {
        Election storage election = elections[_electionId];
        
        return (
            election.name,
            election.candidates,
            election.startTime,
            election.endTime,
            election.active,
            election.voters.length
        );
    }
    
    function isAuthorizedVoter(address _voter) public view returns (bool) {
        return authorizedVoters[_voter];
    }
    
    function getElectionCount() public view returns (uint256) {
        return electionCounter;
    }
}
