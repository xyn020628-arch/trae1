import 'package:flutter/services.dart';
import 'package:http/http.dart';
import 'package:web3dart/web3dart.dart';

class BlockchainService {
  final String _rpcUrl = "https://data-seed-prebsc-1-s1.binance.org:8545/"; // BSC Testnet RPC
  final String _privateKey = "YOUR_PRIVATE_KEY_HERE"; // Replace with user's private key
  final String _contractAddress = "YOUR_CONTRACT_ADDRESS_HERE"; // Replace with deployed contract address

  late Web3Client _client;
  late DeployedContract _contract;
  late ContractFunction _storeCheckIn;
  late EthPrivateKey _credentials;

  BlockchainService() {
    _client = Web3Client(_rpcUrl, Client());
    _initContract();
  }

  Future<void> _initContract() async {
    String abi = await rootBundle.loadString('assets/abi.json');
    _contract = DeployedContract(
      ContractAbi.fromJson(abi, 'CheckInStore'),
      EthereumAddress.fromHex(_contractAddress),
    );
    _storeCheckIn = _contract.function('storeCheckIn');
    _credentials = EthPrivateKey.fromHex(_privateKey);
  }

  Future<String> submitCheckIn({
    required String userId,
    required String locationName,
    required double latitude,
    required double longitude,
    required String photoHash,
  }) async {
    try {
      final response = await _client.sendTransaction(
        _credentials,
        Transaction.callContract(
          contract: _contract,
          function: _storeCheckIn,
          parameters: [
            userId,
            locationName,
            latitude.toString(),
            longitude.toString(),
            photoHash,
          ],
        ),
        chainId: 97, // BSC Testnet Chain ID
      );
      return response; // Transaction Hash
    } catch (e) {
      print("Blockchain error: $e");
      rethrow;
    }
  }

  Future<EtherAmount> getBalance() async {
    return await _client.getBalance(_credentials.address);
  }
}
