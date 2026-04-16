// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CheckInStore {
    struct Record {
        string userId;
        uint256 timestamp;
        string locationName;
        string latitude;
        string longitude;
        string photoHash; // Hash of the photo stored on IPFS or Cloud Storage
    }

    // Mapping from transaction hash to check-in record
    // In practice, we might store them in an array and emit an event
    Record[] public records;

    event NewCheckIn(
        address indexed userAddress,
        string userId,
        uint256 timestamp,
        string locationName,
        string photoHash
    );

    function storeCheckIn(
        string memory _userId,
        string memory _locationName,
        string memory _latitude,
        string memory _longitude,
        string memory _photoHash
    ) public {
        records.push(Record({
            userId: _userId,
            timestamp: block.timestamp,
            locationName: _locationName,
            latitude: _latitude,
            longitude: _longitude,
            photoHash: _photoHash
        }));

        emit NewCheckIn(msg.sender, _userId, block.timestamp, _locationName, _photoHash);
    }

    function getRecordsCount() public view returns (uint256) {
        return records.length;
    }
}
