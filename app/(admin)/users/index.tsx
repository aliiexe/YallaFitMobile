import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { adminService } from '../../../services/admin.service';
import { UserDto, CreateUserDto } from '../../../types';
import Button from '../../../components/common/Button';
import Input from '../../../components/common/Input';
import AppHeader from '../../../components/navigation/AppHeader';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../../constants/colors';
import Header from '../../../components/common/Header';

export default function UsersIndex() {
    const [users, setUsers] = useState<UserDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [creating, setCreating] = useState(false);

    // Form state
    const [newUser, setNewUser] = useState<CreateUserDto>({
        NomComplet: '',
        Email: '',
        MotDePasse: '',
        Role: 'Sportif'
    });

    const fetchUsers = async () => {
        try {
            const data = await adminService.getAllUsers();
            setUsers(data);
        } catch (error) {
            console.error('Error fetching users:', error);
            Alert.alert('Erreur', 'Impossible de charger les utilisateurs');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchUsers();
    };

    const handleCreateUser = async () => {
        if (!newUser.NomComplet || !newUser.Email || !newUser.MotDePasse) {
            Alert.alert('Erreur', 'Veuillez remplir tous les champs');
            return;
        }

        setCreating(true);
        try {
            await adminService.createUser(newUser);
            Alert.alert('Succès', 'Utilisateur créé avec succès');
            setModalVisible(false);
            setNewUser({ NomComplet: '', Email: '', MotDePasse: '', Role: 'Sportif' });
            fetchUsers();
        } catch (error) {
            console.error('Error creating user:', error);
            Alert.alert('Erreur', 'Impossible de créer l\'utilisateur');
        } finally {
            setCreating(false);
        }
    };

    const handleDeleteUser = async (id: number) => {
        Alert.alert(
            'Confirmer',
            'Êtes-vous sûr de vouloir supprimer cet utilisateur ?',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Supprimer',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await adminService.deleteUser(id);
                            fetchUsers();
                        } catch (error) {
                            Alert.alert('Erreur', 'Impossible de supprimer l\'utilisateur');
                        }
                    }
                }
            ]
        );
    };

    const getRoleBadgeColor = (role: string) => {
        switch (role) {
            case 'Admin':
                return { bg: Colors.error + '33', text: Colors.error, border: Colors.error + '4D' };
            case 'Coach':
                return { bg: Colors.primary + '33', text: Colors.primary, border: Colors.primary + '4D' };
            case 'Sportif':
                return { bg: Colors.secondary + '33', text: Colors.secondary, border: Colors.secondary + '4D' };
            default:
                return { bg: Colors.surface, text: Colors.textSecondary, border: Colors.border };
        }
    };

    const getInitials = (name: string) => {
        return name?.charAt(0)?.toUpperCase() || 'U';
    };

    const renderUserRow = ({ item }: { item: UserDto }) => {
        const badgeColors = getRoleBadgeColor(item.Role);

        return (
            <View style={styles.tableRow}>
                {/* User Info */}
                <View style={styles.userCell}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{getInitials(item.NomComplet)}</Text>
                    </View>
                    <Text style={styles.userName}>{item.NomComplet}</Text>
                </View>

                {/* Email */}
                <View style={styles.emailCell}>
                    <Text style={styles.emailText}>{item.Email}</Text>
                </View>

                {/* Role Badge */}
                <View style={styles.roleCell}>
                    <View style={[styles.roleBadge, { backgroundColor: badgeColors.bg, borderColor: badgeColors.border }]}>
                        <Text style={[styles.roleText, { color: badgeColors.text }]}>{item.Role}</Text>
                    </View>
                </View>

                {/* Actions */}
                <View style={styles.actionsCell}>
                    <TouchableOpacity
                        onPress={() => handleDeleteUser(item.Id)}
                        style={styles.deleteButton}
                    >
                        <Text style={styles.actionText}>Suppr.</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Header
                title="Gestion des Utilisateurs"
                rightButton={{
                    label: 'Ajouter',
                    onPress: () => setModalVisible(true),
                    variant: 'primary'
                }}
            />

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                    <Text style={styles.loadingText}>Chargement...</Text>
                </View>
            ) : (
                <ScrollView
                    style={styles.content}
                    refreshControl={
                        <ActivityIndicator size="small" color={Colors.primary} />
                    }
                >
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardTitle}>Tous les utilisateurs ({users.length})</Text>
                        </View>

                        {/* Table */}
                        <View style={styles.table}>
                            {/* Table Header */}
                            <View style={styles.tableHeader}>
                                <Text style={[styles.headerText, styles.userHeader]}>Utilisateur</Text>
                                <Text style={[styles.headerText, styles.emailHeader]}>Email</Text>
                                <Text style={[styles.headerText, styles.roleHeader]}>Rôle</Text>
                                <Text style={[styles.headerText, styles.actionsHeader]}>Actions</Text>
                            </View>

                            {/* Table Body */}
                            {users.length > 0 ? (
                                <FlatList
                                    data={users}
                                    renderItem={renderUserRow}
                                    keyExtractor={(item) => item.Id.toString()}
                                    scrollEnabled={false}
                                />
                            ) : (
                                <View style={styles.emptyState}>
                                    <Text style={styles.emptyText}>Aucun utilisateur trouvé</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </ScrollView>
            )}

            {/* Create User Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Nouvel Utilisateur</Text>

                        <Input
                            placeholder="Nom Complet"
                            value={newUser.NomComplet}
                            onChangeText={(text: string) => setNewUser({ ...newUser, NomComplet: text })}
                        />
                        <Input
                            placeholder="Email"
                            value={newUser.Email}
                            onChangeText={(text: string) => setNewUser({ ...newUser, Email: text })}
                            autoCapitalize="none"
                            keyboardType="email-address"
                        />
                        <Input
                            placeholder="Mot de passe"
                            value={newUser.MotDePasse}
                            onChangeText={(text: string) => setNewUser({ ...newUser, MotDePasse: text })}
                            secureTextEntry
                        />

                        <View style={styles.roleContainer}>
                            <Text style={styles.label}>Rôle:</Text>
                            <View style={styles.roleButtons}>
                                {['Sportif', 'Coach', 'Admin'].map((role) => (
                                    <TouchableOpacity
                                        key={role}
                                        style={[
                                            styles.roleOption,
                                            newUser.Role === role && styles.roleOptionSelected
                                        ]}
                                        onPress={() => setNewUser({ ...newUser, Role: role as any })}
                                    >
                                        <Text style={[
                                            styles.roleOptionText,
                                            newUser.Role === role && styles.roleOptionTextSelected
                                        ]}>{role}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.modalButtons}>
                            <Button
                                title="Annuler"
                                onPress={() => setModalVisible(false)}
                                variant="outline"
                                style={styles.modalButton}
                            />
                            <Button
                                title="Créer"
                                onPress={handleCreateUser}
                                loading={creating}
                                style={styles.modalButton}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    headerContainer: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.border + '40',
    },
    pageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    pageTitle: {
        fontSize: FontSizes.xl,
        fontWeight: 'bold',
        color: Colors.text,
    },
    pageSubtitle: {
        fontSize: FontSizes.sm,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    addButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.md,
    },
    addButtonText: {
        fontSize: FontSizes.sm,
        color: Colors.text,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: Spacing.lg,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: Spacing.md,
        color: Colors.textSecondary,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.border,
        overflow: 'hidden',
    },
    cardHeader: {
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    cardTitle: {
        fontSize: FontSizes.md,
        fontWeight: 'bold',
        color: Colors.text,
    },
    table: {
        width: '100%',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: Colors.background,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    headerText: {
        fontSize: FontSizes.xs,
        fontWeight: '600',
        color: Colors.textSecondary,
        textTransform: 'uppercase',
    },
    userHeader: {
        flex: 2,
    },
    emailHeader: {
        flex: 2,
    },
    roleHeader: {
        flex: 1,
    },
    actionsHeader: {
        flex: 1,
        textAlign: 'right',
    },
    tableRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
    },
    userCell: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary + '33',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: FontSizes.sm,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    userName: {
        fontSize: FontSizes.sm,
        fontWeight: '600',
        color: Colors.text,
        flex: 1,
    },
    emailCell: {
        flex: 2,
    },
    emailText: {
        fontSize: FontSizes.sm,
        color: Colors.textSecondary,
    },
    roleCell: {
        flex: 1,
    },
    roleBadge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
        borderWidth: 1,
        alignSelf: 'flex-start',
    },
    roleText: {
        fontSize: FontSizes.xs,
        fontWeight: '600',
    },
    actionsCell: {
        flex: 1,
        alignItems: 'flex-end',
    },
    deleteButton: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.sm,
        backgroundColor: Colors.error + '1A',
    },
    actionText: {
        fontSize: FontSizes.xs,
        color: Colors.error,
        fontWeight: '600',
    },
    emptyState: {
        paddingVertical: Spacing.xxl,
        alignItems: 'center',
    },
    emptyText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.md,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        padding: Spacing.lg,
    },
    modalContent: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.xl,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    modalTitle: {
        fontSize: FontSizes.xl,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.lg,
        textAlign: 'center',
    },
    roleContainer: {
        marginVertical: Spacing.md,
    },
    label: {
        color: Colors.text,
        marginBottom: Spacing.sm,
        fontSize: FontSizes.sm,
    },
    roleButtons: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    roleOption: {
        flex: 1,
        paddingVertical: Spacing.sm,
        paddingHorizontal: Spacing.md,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
    },
    roleOptionSelected: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    roleOptionText: {
        color: Colors.text,
        fontSize: FontSizes.sm,
    },
    roleOptionTextSelected: {
        color: Colors.text,
        fontWeight: 'bold',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: Spacing.lg,
        gap: Spacing.md,
    },
    modalButton: {
        flex: 1,
    },
});
