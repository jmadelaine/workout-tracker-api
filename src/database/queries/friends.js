const QUERIES = {
    GET_FRIENDS:
        'WITH $username AS username MATCH (u:User)-[friendship:IS_FRIEND]-(f:User) WHERE u.username = username AND friendship.accepted = true RETURN f',
    GET_SENT_FRIEND_REQUESTS:
        'WITH $username AS username MATCH (u:User)-[friendship:IS_FRIEND]->(f:User) WHERE u.username = username AND friendship.accepted = false RETURN f',
    GET_RECEIVED_FRIEND_REQUESTS:
        'WITH $username AS username MATCH (u:User)<-[friendship:IS_FRIEND]-(f:User) WHERE u.username = username AND friendship.accepted = false RETURN f',
    SEND_FRIEND_REQUEST:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User) WHERE sender.username = senderUsername WITH sender, receiverUsername MATCH (receiver:User) WHERE receiver.username = receiverUsername WITH sender, receiver OPTIONAL MATCH (sender)-[f:IS_FRIEND]-(receiver) WITH f, sender, receiver FOREACH(f IN CASE WHEN f IS NULL THEN [1] ELSE [] END | CREATE (sender)-[:IS_FRIEND { accepted: false } ]->(receiver))',
    CANCEL_FRIEND_REQUEST:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false DELETE friendship',
    ACCEPT_FRIEND_REQUEST:
        'WITH $senderUsername AS senderUsername, $username AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false SET friendship.accepted = true',
    DECLINE_FRIEND_REQUEST:
        'WITH $senderUsername AS senderUsername, $username AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]->(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = false DELETE friendship',
    UNFRIEND:
        'WITH $username AS senderUsername, $friendUsername AS receiverUsername MATCH (sender:User)-[friendship:IS_FRIEND]-(receiver:User) WHERE sender.username = senderUsername AND receiver.username = receiverUsername AND friendship.accepted = true DELETE friendship',
}

// TODO:
// set date friend request sent
// set date friend request accepted 'became friends'

export default QUERIES
